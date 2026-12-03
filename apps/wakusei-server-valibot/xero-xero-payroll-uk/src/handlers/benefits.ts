import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(BenefitObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
