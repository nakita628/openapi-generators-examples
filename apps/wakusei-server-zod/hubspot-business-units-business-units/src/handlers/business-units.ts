import { os } from '@orpc/server'
import * as z from 'zod'
import { CollectionResponsePublicBusinessUnitNoPagingSchema } from '../components'

export const getBusinessUnitsPublic202609BusinessUnitsUserUserId = os
  .route({
    method: 'GET',
    path: '/business-units/public/2026-09/business-units/user/{userId}',
    tags: ['Basic'],
    summary: 'Retrieve brands by associated user',
    description: 'Retrieve the brands that a specific user can access.',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      userId: z.string().meta({ examples: [null] }),
      name: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string().meta({ examples: [null] })),
        )
        .meta({ examples: [null] })
        .exactOptional(),
      properties: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string().meta({ examples: [null] })),
        )
        .meta({ examples: [null] })
        .exactOptional(),
    }),
  )
  .output(CollectionResponsePublicBusinessUnitNoPagingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
