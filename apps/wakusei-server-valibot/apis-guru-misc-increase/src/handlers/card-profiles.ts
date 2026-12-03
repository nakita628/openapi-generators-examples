import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      cursor: v.optional(
        v.pipe(v.string(), v.description('Return the page of entries after this one.')),
      ),
      limit: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
          v.description(
            'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
          ),
        ),
      ),
      'status.in': v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['pending', 'rejected', 'active', 'archived'])),
          ),
          v.description(
            'Return results whose value is in the provided list. For GET requests, this should be encoded as a comma-delimited string, such as `?in=one,two,three`.',
          ),
        ),
      ),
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
    v.object({
      card_profile_id: v.pipe(v.string(), v.description('The identifier of the Card Profile.')),
    }),
  )
  .output(CardProfileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
