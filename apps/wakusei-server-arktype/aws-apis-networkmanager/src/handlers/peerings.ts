import { os } from '@orpc/server'
import { type } from 'arktype'
import { DeletePeeringResponseSchema, ListPeeringsResponseSchema } from '../components'

export const deletePeeringsPeeringId = os
  .route({
    method: 'DELETE',
    path: '/peerings/{peeringId}',
    description: 'Deletes an existing peering connection.',
    successDescription: 'Success',
  })
  .input(
    type({
      peeringId: type('string')
        .and(/^peering-([0-9a-f]{8,17})$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    }),
  )
  .output(DeletePeeringResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPeerings = os
  .route({
    method: 'GET',
    path: '/peerings',
    description: 'Lists the peerings for a core network.',
    successDescription: 'Success',
  })
  .input(
    type({
      'coreNetworkId?': type('string')
        .and(/^core-network-([0-9a-f]{8,17})$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'peeringType?': type("'TRANSIT_GATEWAY'"),
      'edgeLocation?': type('string')
        .and(/[\s\S]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters')),
      'state?': type("'CREATING' | 'FAILED' | 'AVAILABLE' | 'DELETING'"),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 500'),
      'nextToken?': type('string')
        .and(/[\s\S]*/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
    }),
  )
  .output(ListPeeringsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
