export type Task = {
  id: string;
  title: string;
  description?: string;
  createdAt: Date;
};

type TaskStoreGlobal = typeof globalThis & {
  taskStore?: Task[];
};

const globalForTaskStore = globalThis as TaskStoreGlobal;

export const tasks: Task[] = (globalForTaskStore.taskStore ??= [
  {
    id: crypto.randomUUID(),
    title: 'Estudar Next.js',
    description: 'Revisar SSR',
    createdAt: new Date(),
  },
  {
    id: crypto.randomUUID(),
    title: 'Estudar React',
    description: 'Revisar Hooks',
    createdAt: new Date(),
  },
  {
    id: crypto.randomUUID(),
    title: 'Estudar TypeScript',
    description: 'Revisar Tipagem',
    createdAt: new Date(),
  },
  {
    id: crypto.randomUUID(),
    title: 'Estudar Tailwind CSS',
    description: 'Revisar Classes',
    createdAt: new Date(),
  },
  {
    id: crypto.randomUUID(),
    title: 'Estudar Prisma',
    description: 'Revisar ORM',
    createdAt: new Date(),
  },
  {
    id: crypto.randomUUID(),
    title: 'Estudar TRPC',
    description: 'Revisar API',
    createdAt: new Date(),
  },
  {
    id: crypto.randomUUID(),
    title: 'Estudar Zod',
    description: 'Revisar Validação',
    createdAt: new Date(),
  },
  {
    id: crypto.randomUUID(),
    title: 'Estudar Sonner',
    description: 'Revisar Toasts',
    createdAt: new Date(),
  },
  {
    id: crypto.randomUUID(),
    title: 'Estudar Lucide',
    description: 'Revisar Ícones',
    createdAt: new Date(),
  },
  {
    id: crypto.randomUUID(),
    title: 'Estudar React Hook Form',
    description: 'Revisar Formulários',
    createdAt: new Date(),
  },
  {
    id: crypto.randomUUID(),
    title: 'Estudar React Query',
    description: 'Revisar Cache',
    createdAt: new Date(),
  },
  {
    id: crypto.randomUUID(),
    title: 'Estudar Zustand',
    description: 'Revisar State Management',
    createdAt: new Date(),
  },
]);
