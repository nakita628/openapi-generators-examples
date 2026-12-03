import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      personId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [287] }),
      ),
      language: v.optional(v.pipe(v.string(), v.metadata({ examples: ['en'] }))),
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
    v.object({
      personId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [287] }),
      ),
      language: v.optional(v.pipe(v.string(), v.metadata({ examples: ['en'] }))),
    }),
  )
  .output(
    v.partial(
      v.object({
        cast: v.array(CreditCastSchema),
        crew: v.array(CreditCrewSchema),
        id: v.number(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
