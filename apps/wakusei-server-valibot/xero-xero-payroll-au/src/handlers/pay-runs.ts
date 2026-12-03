import { os } from '@orpc/server'
import * as v from 'valibot'
import { PayRunSchema, PayRunsSchema } from '../components'

export const getPayRuns = os
  .route({
    method: 'GET',
    path: '/PayRuns',
    tags: ['PayrollAu'],
    summary: 'Retrieves pay runs',
    successDescription: 'search results matching criteria',
  })
  .input(
    v.object({
      where: v.optional(v.string()),
      order: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(PayRunsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPayRuns = os
  .route({
    method: 'POST',
    path: '/PayRuns',
    tags: ['PayrollAu'],
    summary: 'Creates a pay run',
    successDescription: 'A successful request',
  })
  .input(v.array(PayRunSchema))
  .output(PayRunsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPayRunsPayRunID = os
  .route({
    method: 'GET',
    path: '/PayRuns/{PayRunID}',
    tags: ['PayrollAu'],
    summary: 'Retrieves a pay run by using a unique pay run id',
    successDescription: 'search results matching criteria',
  })
  .input(
    v.object({
      PayRunID: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
      ),
    }),
  )
  .output(PayRunsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPayRunsPayRunID = os
  .route({
    method: 'POST',
    path: '/PayRuns/{PayRunID}',
    tags: ['PayrollAu'],
    summary: 'Updates a pay run',
    description: 'Update properties on a single PayRun',
    successDescription: 'A successful request',
  })
  .input(
    v.object({
      PayRunID: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
      ),
    }),
  )
  .output(PayRunsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
