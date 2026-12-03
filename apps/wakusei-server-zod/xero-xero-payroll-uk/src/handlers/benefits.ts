import { os } from '@orpc/server'
import * as z from 'zod'
import { BenefitObjectSchema, BenefitSchema, BenefitsSchema } from '../components'

export const getBenefits = os
  .route({
    method: 'GET',
    path: '/Benefits',
    tags: ['PayrollUk'],
    summary: 'Retrieves employee benefits',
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
  .output(BenefitsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBenefits = os
  .route({
    method: 'POST',
    path: '/Benefits',
    tags: ['PayrollUk'],
    summary: 'Creates a new employee benefit',
    successDescription: 'search results matching criteria',
  })
  .input(BenefitSchema)
  .output(BenefitObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBenefitsId = os
  .route({
    method: 'GET',
    path: '/Benefits/{id}',
    tags: ['PayrollUk'],
    summary: 'Retrieves a specific benefit by using a unique benefit ID',
    successDescription: 'search results matching criteria',
  })
  .input(z.object({ id: z.uuid() }))
  .output(BenefitObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
