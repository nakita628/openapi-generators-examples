import { os } from '@orpc/server'
import * as v from 'valibot'
import { EndpointGetAutocompletesSchema } from '../components'

export const getAutocompletes = os
  .route({
    method: 'GET',
    path: '/autocompletes',
    tags: ['autocompletes'],
    description:
      "Retrieve an array of names and locations, filtered by category, that begin with the query string passed in. Ideally used for search autocomplete dropdowns, as the search functionality filters against name and location. The four potential categories are: `conversations` for names of users you are in existing conversations with; `matches` for names of users you have previously skipped over; `people` for names of all other users; `locations` for locations of users. Only users and their locations who exist with the current access token's bubble are considered.",
    successDescription: 'Valid Response',
  })
  .input(
    v.object({
      query: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
    }),
  )
  .output(EndpointGetAutocompletesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
