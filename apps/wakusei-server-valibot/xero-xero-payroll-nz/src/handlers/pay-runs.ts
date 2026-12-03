import { os } from '@orpc/server'
import * as v from 'valibot'
import { PayRunObjectSchema, PayRunSchema, PayRunsSchema } from '../components'

export const getPayRuns = os
  .route({
    method: 'GET',
    path: '/PayRuns',
    tags: ['PayrollNz'],
    summary: 'Retrieves pay runs',
    successDescription: 'search results matching criteria',
  })
  .input(
    v.object({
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
      status: v.optional(v.picklist(['Draft', 'Posted'])),
    }),
  )
  .output(PayRunsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPayRuns = os
  .route({
    method: 'POST',
    path: '/PayRuns',
    tags: ['PayrollNz'],
    summary: 'Creates a pay run',
    successDescription: 'created payrun results',
  })
  .input(PayRunSchema)
  .output(PayRunObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPayRunsPayRunID = os
  .route({
    method: 'GET',
    path: '/PayRuns/{PayRunID}',
    tags: ['PayrollNz'],
    summary: 'Retrieves a specific pay run by using a unique pay run ID',
    successDescription: 'search results matching criteria',
  })
  .input(
    v.object({
      PayRunID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(PayRunObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
