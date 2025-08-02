import { useCreateTodo } from '@/features/todo-list/hooks/use-create-todo'
import { useDeleteTodo } from '@/features/todo-list/hooks/use-delete-todo'
import { useGetTodosNoPagination } from '@/features/todo-list/hooks/use-get-todos'
import { useToggleTodo } from '@/features/todo-list/hooks/use-toggle-todo'

export const TodoListPage = () => {
	const { todoItems, isLoading, error } = useGetTodosNoPagination()
	const { handleCreate, isCreatePending } = useCreateTodo()
	const { handleDelete, getIsDeletePending } = useDeleteTodo()
	const { toggleDone } = useToggleTodo()

	if (isLoading) {
		return <div>Loading</div>
	}

	if (error) {
		return <div>error: {JSON.stringify(error)}</div>
	}

	return (
		<div className='p-5 mx-auto max-w-[1200px] mt-10'>
			<h1 className='text-3xl font-bold underline mb-5'>Todo LIst</h1>

			<form className='flex gap-2 mb-5' onSubmit={handleCreate}>
				<input
					type='text'
					name='text'
					className='rounded p-2 border border-teal-500'
				/>
				<button
					disabled={isCreatePending}
					type='submit'
					className='rounded p-2 border border-teal-500 disabled:opacity-50'
				>
					{!isCreatePending ? 'Создать' : 'Создание...'}
				</button>
			</form>

			<div className={'flex flex-col gap-4'}>
				{todoItems?.map(todo => (
					<div
						className='border border-slate-300 rounded p-3 flex justify-between'
						key={todo.id}
					>
						<input
							type='checkbox'
							checked={todo.done}
							onChange={() => toggleDone(todo.id, todo.done)}
						/>
						<div>{todo.text}</div>
						<button
							className='text-red-500 font-bold disabled:text-red-300'
							disabled={getIsDeletePending(todo.id)}
							onClick={() => {
								handleDelete(todo.id)
							}}
						>
							Удалить
						</button>
					</div>
				))}
			</div>
		</div>
	)
}

export const Component = TodoListPage
