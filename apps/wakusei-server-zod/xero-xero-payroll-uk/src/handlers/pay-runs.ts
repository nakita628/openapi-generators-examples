import { os } from '@orpc/server'
import * as z from 'zod'
import { PayRunObjectSchema, PayRunsSchema } from '../components'

export const getPayRuns = os
  .route({
    method: 'GET',
    path: '/PayRuns',
    tags: ['PayrollUk'],
    summary: 'Retrieves pay runs',
    successDescription: 'search results matching criteria',
  })
  .input(
    z.object({
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      status: z.enum(['Draft', 'Posted']).exactOptional(),
    }),
  )
  .output(PayRunsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPayRunsPayRunID = os
  .route({
    method: 'GET',
    path: '/PayRuns/{PayRunID}',
    tags: ['PayrollUk'],
    summary: 'Retrieves a specific pay run by using a unique pay run ID',
    successDescription: 'search results matching criteria',
  })
  .input(z.object({ PayRunID: z.uuid() }))
  .output(PayRunObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
