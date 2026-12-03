import { os } from '@orpc/server'
import * as z from 'zod'
import { BenefitSchema, SuperannuationObjectSchema, SuperannuationsSchema } from '../components'

export const getSuperannuations = os
  .route({
    method: 'GET',
    path: '/Superannuations',
    tags: ['PayrollNz'],
    summary: 'Retrieves superannuations',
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
    }),
  )
  .output(SuperannuationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSuperannuations = os
  .route({
    method: 'POST',
    path: '/Superannuations',
    tags: ['PayrollNz'],
    summary: 'Creates a new superannuation',
    successDescription: 'search results matching criteria',
  })
  .input(BenefitSchema)
  .output(SuperannuationObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSuperannuationsSuperannuationID = os
  .route({
    method: 'GET',
    path: '/Superannuations/{SuperannuationID}',
    tags: ['PayrollNz'],
    summary: 'Retrieves a specific superannuation using a unique superannuation ID',
    successDescription: 'search results matching criteria',
  })
  .input(z.object({ SuperannuationID: z.uuid() }))
  .output(SuperannuationObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
