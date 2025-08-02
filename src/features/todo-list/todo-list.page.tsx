import { useTodoListNoPagination } from '@/features/todo-list/use-todo-list'
import { useCreateTodo } from '@/features/todo-list/use-create-todo'

export const TodoListPage = () => {
	const { todoItems, isLoading, error } = useTodoListNoPagination()
	const { handleCreate, isPending } = useCreateTodo()

	if (isLoading) {
		return <div>Loading</div>
	}

	if (error) {
		return <div>error: {JSON.stringify(error)}</div>
	}

	return (
		<div className='p-5 mx-auto max-w-[1200px] mt-10'>
			<h1 className='text-3xl font-bold underline mb-5'>Todo LIst</h1>

			<form className='flex gap-2 mb-5' onClick={handleCreate}>
				<input
					type='text'
					name='text'
					className='rounded p-2 border border-teal-500'
				/>
				<button
					disabled={isPending}
					type='submit'
					className='rounded p-2 border border-teal-500 disabled:opacity-50'
				>
					{!isPending ? 'Создать' : 'Создание...'}
				</button>
			</form>

			<div className={'flex flex-col gap-4'}>
				{todoItems?.map(todo => (
					<div
						className='border border-slate-300 rounded p-3 flex justify-between'
						key={todo.id}
					>
						<div>{todo.text}</div>
					</div>
				))}
			</div>
		</div>
	)
}

export const Component = TodoListPage
