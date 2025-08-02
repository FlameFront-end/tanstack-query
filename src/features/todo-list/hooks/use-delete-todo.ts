import { useMutation, useQueryClient } from '@tanstack/react-query'
import { todoListApi } from '@/features/todo-list/api'

export function useDeleteTodo() {
	const queryClient = useQueryClient()

	const deleteTodoMutation = useMutation({
		mutationFn: todoListApi.deleteTodo,
		onSettled() {
			void queryClient.invalidateQueries({
				queryKey: [todoListApi.baseKey]
			})
		},
		// ручное кэширование
		async onSuccess(_, deletedId) {
			queryClient.setQueryData(
				todoListApi.getTodoListNoPaginationQueryOptions().queryKey,
				todos => todos?.filter(item => item.id !== deletedId)
			)
		}
	})

	const handleDelete = (id: string) => {
		deleteTodoMutation.mutate(id)
	}

	return {
		handleDelete,
		getIsDeletePending: (id: string) =>
			deleteTodoMutation.isPending && deleteTodoMutation.variables === id
	}
}
