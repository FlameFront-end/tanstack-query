import { infiniteQueryOptions, queryOptions } from '@tanstack/react-query'

import { apiRequest } from '@/shared/api/api-instance'
import {
	ApiRequestOptions,
	PaginatedParams,
	PaginatedResult,
	TodoDto
} from '@/shared/types'

const DEFAULT_PER_PAGE = 10

const fetchTodoList = (
	{ page, perPage = DEFAULT_PER_PAGE }: PaginatedParams,
	{ signal }: ApiRequestOptions = {}
): Promise<PaginatedResult<TodoDto>> => {
	return apiRequest<PaginatedResult<TodoDto>>(
		{
			method: 'GET',
			url: '/tasks',
			signal,
			params: {
				_page: page,
				_per_page: perPage
			}
		},
		{
			customErrorMessage: 'Не удалось загрузить список задач'
		}
	)
}

export const todoListApi = {
	baseKey: 'tasks',
	getTodoListInfiniteQueryOptions: () =>
		infiniteQueryOptions({
			queryKey: [todoListApi.baseKey, 'list'],
			queryFn: ({ pageParam = 1, signal }) =>
				fetchTodoList({ page: pageParam }, { signal }),
			initialPageParam: 1,
			getNextPageParam: lastPage => lastPage.next,
			select: data => data.pages.flatMap(page => page.data)
		}),

	getTodoListQueryOptions: ({
		page,
		perPage = DEFAULT_PER_PAGE
	}: PaginatedParams) => {
		return queryOptions<PaginatedResult<TodoDto>, Error>({
			queryKey: [todoListApi.baseKey, 'list', { page, perPage }],
			queryFn: ({ signal }) =>
				fetchTodoList({ page, perPage }, { signal })
		})
	},

	getTodoListNoPaginationQueryOptions: () => {
		return queryOptions({
			queryKey: [todoListApi.baseKey, 'list'],
			queryFn: ({ signal }) =>
				apiRequest<TodoDto[]>(
					{
						url: '/tasks',
						signal
					},
					{
						customErrorMessage: 'Не удалось загрузить список задач'
					}
				)
		})
	},

	createTodo: (data: TodoDto) => {
		return apiRequest<TodoDto>(
			{
				method: 'POST',
				url: '/tasks',
				data
			},
			{
				customErrorMessage: 'Не удалось создать задачу'
			}
		)
	},
	updateTodo: (data: Partial<TodoDto> & { id: string }) => {
		return apiRequest<TodoDto>(
			{
				method: 'PATCH',
				url: `/tasks/${data.id}`,
				data
			},
			{
				customErrorMessage: 'Не удалось обновить задачу'
			}
		)
	},
	deleteTodo: (id: string) => {
		return apiRequest<void>(
			{
				method: 'DELETE',
				url: `/tasks/${id}`
			},
			{
				customErrorMessage: 'Не удалось удалить задачу'
			}
		)
	}
}
