import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(
    type({
      partyId: type('string').narrow(
        (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
      ),
    }),
  )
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
    type({
      partyId: type('string').narrow(
        (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
      ),
      'pageNumber?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(PartyAttorneyAssociationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
