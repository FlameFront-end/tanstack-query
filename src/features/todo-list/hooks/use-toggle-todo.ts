import { useMutation, useQueryClient } from '@tanstack/react-query'
import { todoListApi } from '@/features/todo-list/api'

export function useToggleTodo() {
	const queryClient = useQueryClient()

	const updateTodoMutation = useMutation({
		mutationFn: todoListApi.updateTodo,
		onMutate: async newTodo => {
			await queryClient.cancelQueries({
				queryKey: [todoListApi.baseKey]
			})

			const previousTodos = queryClient.getQueryData(
				todoListApi.getTodoListNoPaginationQueryOptions().queryKey
			)

			queryClient.setQueryData(
				todoListApi.getTodoListNoPaginationQueryOptions().queryKey,
				old =>
					old?.map(todo =>
						todo.id === newTodo.id ? { ...todo, ...newTodo } : todo
					)
			)

			return { previousTodos }
		},
		onError: (_, __, context) => {
			if (context) {
				queryClient.setQueryData(
					todoListApi.getTodoListNoPaginationQueryOptions().queryKey,
					context.previousTodos
				)
			}
		},
		onSettled: () =>
			queryClient.invalidateQueries({ queryKey: [todoListApi.baseKey] })
	})

	const toggleDone = (id: string, done: boolean) => {
		updateTodoMutation.mutate({ id, done: !done })
	}

	return { toggleDone }
}
