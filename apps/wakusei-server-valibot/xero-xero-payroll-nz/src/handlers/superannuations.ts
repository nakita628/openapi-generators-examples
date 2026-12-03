import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(
    v.object({
      SuperannuationID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(SuperannuationObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
