'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useTRPC } from '@/trpc/provider';
import { useMutation, useQueryClient } from '@tanstack/react-query';

import type { Task } from '@/server/data/taskStore';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/components/ui/toast';

type TaskFormProps = {
  task?: Task;
};

const TaskForm = ({ task }: TaskFormProps) => {
  const [titulo, setTitulo] = useState(task?.titulo ?? '');
  const [descricao, setDescricao] = useState(task?.descricao ?? '');
  const { showToast } = useToast();

  const router = useRouter();
  const trpc = useTRPC();
  const queryClient = useQueryClient();

  const createMutation = useMutation(
    trpc.task.create.mutationOptions({
      onSuccess: async () => {
        await queryClient.invalidateQueries(trpc.task.listPaginated.infiniteQueryFilter({ limit: 10 }));

        showToast('Tarefa criada com sucesso!', 'success');
        router.push('/');
      },
      onError: (error) => {
        showToast('Ocorreu um erro ao criar a tarefa.', 'error');
        console.error('Erro ao criar a tarefa:', error);
      },
    }),
  );

  const updateMutation = useMutation(
    trpc.task.update.mutationOptions({
      onSuccess: async () => {
        await queryClient.invalidateQueries(trpc.task.listPaginated.infiniteQueryFilter({ limit: 10 }));

        showToast('Tarefa atualizada com sucesso!', 'success');
        router.push('/');
      },
      onError: (error) => {
        showToast('Ocorreu um erro ao atualizar a tarefa.', 'error');
        console.error('Erro ao atualizar a tarefa:', error);
      },
    }),
  );

  const isLoading = createMutation.isPending || updateMutation.isPending;

  useEffect(() => {
    setTitulo(task?.titulo ?? '');
    setDescricao(task?.descricao ?? '');
  }, [task?.id]);

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!titulo.trim()) {
      showToast('O título é obrigatório.', 'error');
      return;
    }

    const input = {
      titulo: titulo.trim(),
      descricao: descricao.trim(),
    };

    if (task) {
      updateMutation.mutate({ id: task.id, ...input });
    } else {
      createMutation.mutate(input);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="space-y-2">
        <label htmlFor="titulo" className="text-sm font-medium text-foreground">
          Título
        </label>
        <Input
          id="titulo"
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
          required
          type="text"
          placeholder="Digite o título da tarefa"
          disabled={isLoading}
        />
      </div>

      <div className="space-y-2">
        <label htmlFor="descricao" className="text-sm font-medium text-foreground">
          Descrição
        </label>
        <Textarea
          id="descricao"
          value={descricao}
          onChange={(e) => setDescricao(e.target.value)}
          placeholder="Digite a descrição da tarefa"
          disabled={isLoading}
        />
      </div>

      <Button disabled={isLoading} type="submit" size="lg" className="w-full mt-2">
        {isLoading ? (task ? 'Salvando...' : 'Criando...') : task ? 'Salvar Alterações' : 'Criar Tarefa'}
      </Button>
    </form>
  );
};

export default TaskForm;
