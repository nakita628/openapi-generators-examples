import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      queryId: z.string(),
      parameters: z
        .record(
          z.string(),
          z
            .any()
            .meta({
              description:
                'Key value properties of any type, depending on the query output schema.',
            }),
        )
        .meta({
          description:
            'This contains the required parameters for the query, this depends on query type, setup and bindings.',
        })
        .exactOptional(),
      pagination: z
        .object({
          page: z
            .string()
            .meta({ description: 'The page which has been returned from a previous query.' })
            .exactOptional(),
          limit: z
            .number()
            .meta({ description: 'The number of rows to return per page.' })
            .exactOptional(),
        })
        .meta({
          description:
            'For supported query types (currently on REST) pagination can be performed using these properties.',
        })
        .exactOptional(),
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
