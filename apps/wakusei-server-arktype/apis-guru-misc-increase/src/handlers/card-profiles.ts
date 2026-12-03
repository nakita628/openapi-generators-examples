import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'cursor?': type('string').describe('Return the page of entries after this one.'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0')
        .describe(
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
        ),
      'status.in?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'pending' | 'rejected' | 'active' | 'archived'").array(),
        )
        .describe(
          'Return results whose value is in the provided list. For GET requests, this should be encoded as a comma-delimited string, such as `?in=one,two,three`.',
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
  .input(type({ card_profile_id: type('string').describe('The identifier of the Card Profile.') }))
  .output(CardProfileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
