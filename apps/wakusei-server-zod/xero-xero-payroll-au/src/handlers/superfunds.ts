import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      where: z.string().exactOptional(),
      order: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
  .input(z.array(SuperFundSchema))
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
    z.object({
      SuperFundID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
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
    z.object({
      SuperFundID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
    }),
  )
  .output(SuperFundsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
