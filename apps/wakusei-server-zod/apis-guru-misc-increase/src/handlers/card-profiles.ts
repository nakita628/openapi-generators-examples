import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CardProfileListSchema,
  CardProfileSchema,
  CreateACardProfileParametersSchema,
} from '../components'

export const getCardProfiles = os
  .route({
    method: 'GET',
    path: '/card_profiles',
    summary: 'List Card Profiles',
    successDescription: 'Card Profile List',
  })
  .input(
    z.object({
      cursor: z
        .string()
        .meta({ description: 'Return the page of entries after this one.' })
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .meta({
          description:
            'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
        })
        .exactOptional(),
      'status.in': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['pending', 'rejected', 'active', 'archived'])),
        )
        .meta({
          description:
            'Return results whose value is in the provided list. For GET requests, this should be encoded as a comma-delimited string, such as `?in=one,two,three`.',
        })
        .exactOptional(),
    }),
  )
  .output(CardProfileListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCardProfiles = os
  .route({
    method: 'POST',
    path: '/card_profiles',
    summary: 'Create a Card Profile',
    successDescription: 'Card Profile',
  })
  .input(CreateACardProfileParametersSchema)
  .output(CardProfileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCardProfilesCardProfileId = os
  .route({
    method: 'GET',
    path: '/card_profiles/{card_profile_id}',
    summary: 'Retrieve a Card Profile',
    successDescription: 'Card Profile',
  })
  .input(
    z.object({
      card_profile_id: z.string().meta({ description: 'The identifier of the Card Profile.' }),
    }),
  )
  .output(CardProfileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
