import { os } from '@orpc/server'
import * as v from 'valibot'
import { ExecuteQueryOutputSchema, NameSearchSchema, QuerySearchSchema } from '../components'

export const postQueriesQueryId = os
  .route({
    method: 'POST',
    path: '/queries/{queryId}',
    tags: ['queries'],
    summary: 'Execute a query',
    description:
      'Queries which have been created within a Budibase app can be executed using this,',
    successDescription: 'Returns the result of the query execution.',
  })
  .input(
    v.object({
      queryId: v.string(),
      parameters: v.optional(
        v.pipe(
          v.record(
            v.string(),
            v.pipe(
              v.any(),
              v.description(
                'Key value properties of any type, depending on the query output schema.',
              ),
            ),
          ),
          v.description(
            'This contains the required parameters for the query, this depends on query type, setup and bindings.',
          ),
        ),
      ),
      pagination: v.optional(
        v.pipe(
          v.partial(
            v.object({
              page: v.pipe(
                v.string(),
                v.description('The page which has been returned from a previous query.'),
              ),
              limit: v.pipe(v.number(), v.description('The number of rows to return per page.')),
            }),
          ),
          v.description(
            'For supported query types (currently on REST) pagination can be performed using these properties.',
          ),
        ),
      ),
    }),
  )
  .output(ExecuteQueryOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postQueriesSearch = os
  .route({
    method: 'POST',
    path: '/queries/search',
    tags: ['queries'],
    summary: 'Search for queries',
    description: 'Based on query properties (currently only name) search for queries.',
    successDescription: 'Returns the queries found based on the search parameters.',
  })
  .input(NameSearchSchema)
  .output(QuerySearchSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
