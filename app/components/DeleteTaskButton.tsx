'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useTRPC } from '@/trpc/provider';

import { Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/toast';

const DeleteTaskButton = ({ id }: { id: string }) => {
  const { showToast } = useToast();

  const trpc = useTRPC();
  const queryClient = useQueryClient();

  const deleteMutation = useMutation(
    trpc.task.delete.mutationOptions({
      onSuccess: async () => {
        await queryClient.invalidateQueries(trpc.task.listPaginated.infiniteQueryFilter({ limit: 10 }));

        showToast('Tarefa excluída com sucesso!', 'success');
      },
      onError: (error) => {
        showToast('Ocorreu um erro ao excluir a tarefa.', 'error');
        console.error('Erro ao excluir a tarefa:', error);
      },
    }),
  );

  const handleClick = async () => {
    const confirmDelete = window.confirm('Deseja realmente excluir esta tarefa?');
    if (!confirmDelete) return;

    deleteMutation.mutate({ id });
  };

  return (
    <Button onClick={handleClick} disabled={deleteMutation.isPending} variant="destructive" size="sm" className="gap-2">
      <Trash2 className="w-4 h-4" />
      {deleteMutation.isPending ? 'Excluindo...' : 'Excluir'}
    </Button>
  );
};

export default DeleteTaskButton;
