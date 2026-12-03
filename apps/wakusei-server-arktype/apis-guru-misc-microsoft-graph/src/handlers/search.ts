import { os } from '@orpc/server'
import { type } from 'arktype'
import { MicrosoftGraphSearchEntitySchema, MicrosoftGraphSearchRequestSchema } from '../components'

export const getSearch = os
  .route({ method: 'GET', path: '/search', tags: ['search.searchEntity'], summary: 'Get search' })
  .input(
    type({
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'id'[]").narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$expand?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'*'[]").narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSearch = os
  .route({
    method: 'PATCH',
    path: '/search',
    tags: ['search.searchEntity'],
    summary: 'Update search',
  })
  .input(MicrosoftGraphSearchEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSearchMicrosoftGraphQuery = os
  .route({
    method: 'POST',
    path: '/search/microsoft.graph.query',
    tags: ['search.Actions'],
    summary: 'Invoke action query',
    successStatus: 201,
  })
  .input(type({ 'requests?': type(MicrosoftGraphSearchRequestSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
