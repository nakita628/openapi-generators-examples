import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.array(PayRunSchema))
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
    z.object({ PayRunID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }) }),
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
    z.object({ PayRunID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }) }),
  )
  .output(PayRunsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
