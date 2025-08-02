import { useMutation, useQueryClient } from '@tanstack/react-query'
import { todoListApi } from '@/features/todo-list/api'
import { nanoid } from 'nanoid'
import { FormEvent } from 'react'

export function useCreateTodo() {
	const queryClient = useQueryClient()

	const createTodoMutation = useMutation({
		mutationFn: todoListApi.createTodo,
		async onSettled() {
			await queryClient.invalidateQueries(
				todoListApi.getTodoListNoPaginationQueryOptions()
			)
		}
	})

	const handleCreate = (e: FormEvent<HTMLFormElement>) => {
		e.preventDefault()

		const formData = new FormData(e.currentTarget)

		const text = String(formData.get('text'))

		if (!text?.length) return

		createTodoMutation.mutate({
			id: nanoid(),
			done: false,
			text,
			userId: '1'
		})

		e.currentTarget.reset()
	}

	return { handleCreate, isCreatePending: createTodoMutation.isPending }
}
