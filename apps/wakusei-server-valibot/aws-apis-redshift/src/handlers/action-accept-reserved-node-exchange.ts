import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionAcceptReservedNodeExchange = os
  .route({
    method: 'GET',
    path: '/#Action=AcceptReservedNodeExchange',
    description:
      'Exchanges a DC1 Reserved Node for a DC2 Reserved Node with no changes to the configuration (term, payment type, or number of nodes) and no additional costs. ',
    successDescription: 'Success',
  })
  .input(
    v.object({
      ReservedNodeId: v.pipe(v.string(), v.maxCodePoints(2147483647)),
      TargetReservedNodeOfferingId: v.pipe(v.string(), v.maxCodePoints(2147483647)),
      Action: v.literal('AcceptReservedNodeExchange'),
      Version: v.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionAcceptReservedNodeExchange = os
  .route({
    method: 'POST',
    path: '/#Action=AcceptReservedNodeExchange',
    description:
      'Exchanges a DC1 Reserved Node for a DC2 Reserved Node with no changes to the configuration (term, payment type, or number of nodes) and no additional costs. ',
    successDescription: 'Success',
  })
  .input(
    v.object({ Action: v.literal('AcceptReservedNodeExchange'), Version: v.literal('2012-12-01') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
