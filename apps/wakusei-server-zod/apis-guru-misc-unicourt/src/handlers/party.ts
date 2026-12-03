import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ partyId: z.string().length(18) }))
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
    z.object({
      partyId: z.string().length(18),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(PartyAttorneyAssociationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
