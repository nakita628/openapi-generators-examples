import { os } from '@orpc/server'
import * as v from 'valibot'
import { SuperFundSchema, SuperFundsSchema } from '../components'

export const getSuperfunds = os
  .route({
    method: 'GET',
    path: '/Superfunds',
    tags: ['PayrollAu'],
    summary: 'Retrieves superfunds',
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
  .output(SuperFundsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSuperfunds = os
  .route({
    method: 'POST',
    path: '/Superfunds',
    tags: ['PayrollAu'],
    summary: 'Creates a superfund',
    successDescription: 'A successful request',
  })
  .input(v.array(SuperFundSchema))
  .output(SuperFundsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSuperfundsSuperFundID = os
  .route({
    method: 'GET',
    path: '/Superfunds/{SuperFundID}',
    tags: ['PayrollAu'],
    summary: 'Retrieves a superfund by using a unique superfund ID',
    successDescription: 'search results matching criteria',
  })
  .input(
    v.object({
      SuperFundID: v.pipe(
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
  .output(SuperFundsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSuperfundsSuperFundID = os
  .route({
    method: 'POST',
    path: '/Superfunds/{SuperFundID}',
    tags: ['PayrollAu'],
    summary: 'Updates a superfund',
    description: 'Update properties on a single Superfund',
    successDescription: 'A successful request',
  })
  .input(
    v.object({
      SuperFundID: v.pipe(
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
  .output(SuperFundsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
