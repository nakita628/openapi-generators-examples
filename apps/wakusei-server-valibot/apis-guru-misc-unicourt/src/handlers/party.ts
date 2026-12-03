import { os } from '@orpc/server'
import * as v from 'valibot'
import { PartyAttorneyAssociationsSchema, PartySchema } from '../components'

export const getPartyPartyId = os
  .route({
    method: 'GET',
    path: '/party/{partyId}',
    tags: ['Case Docket API'],
    summary: 'Gets details for a requested Party ID.',
    description: 'Retrieve the party with the specified partyId value.',
    successDescription: 'The request is recieved.',
  })
  .input(v.object({ partyId: v.pipe(v.string(), v.codePoints(18)) }))
  .output(PartySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPartyPartyIdAssociatedAttorneys = os
  .route({
    method: 'GET',
    path: '/party/{partyId}/associatedAttorneys',
    tags: ['Case Docket API'],
    summary: 'Gets Associated Attorney details for a requested Party ID.',
    description: 'Retrieve the attorneys in the case with the specified partyId value.',
    successDescription: 'The request is recieved.',
  })
  .input(
    v.object({
      partyId: v.pipe(v.string(), v.codePoints(18)),
      pageNumber: v.optional(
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
  .output(PartyAttorneyAssociationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
