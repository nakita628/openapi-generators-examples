import { os } from '@orpc/server'
import * as z from 'zod'
import { CreditCastSchema, CreditCrewSchema, PersonDetailsSchema } from '../components'

export const getPersonPersonId = os
  .route({
    method: 'GET',
    path: '/person/{personId}',
    tags: ['person'],
    summary: 'Get person details',
    description: 'Returns person details based on provided personId in a JSON object.',
    successDescription: 'Returned person',
  })
  .input(
    z.object({
      personId: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [287] }),
      language: z
        .string()
        .meta({ examples: ['en'] })
        .exactOptional(),
    }),
  )
  .output(PersonDetailsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPersonPersonIdCombinedCredits = os
  .route({
    method: 'GET',
    path: '/person/{personId}/combined_credits',
    tags: ['person'],
    summary: 'Get combined credits',
    description:
      "Returns the person's combined credits based on the provided personId in a JSON object.",
    successDescription: 'Returned combined credits',
  })
  .input(
    z.object({
      personId: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [287] }),
      language: z
        .string()
        .meta({ examples: ['en'] })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      cast: z.array(CreditCastSchema).exactOptional(),
      crew: z.array(CreditCrewSchema).exactOptional(),
      id: z.number().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
