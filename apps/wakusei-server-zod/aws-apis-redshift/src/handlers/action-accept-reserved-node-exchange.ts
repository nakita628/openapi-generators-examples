import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionAcceptReservedNodeExchange = os
  .route({
    method: 'GET',
    path: '/#Action=AcceptReservedNodeExchange',
    description:
      'Exchanges a DC1 Reserved Node for a DC2 Reserved Node with no changes to the configuration (term, payment type, or number of nodes) and no additional costs. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ReservedNodeId: z.string().max(2147483647),
      TargetReservedNodeOfferingId: z.string().max(2147483647),
      Action: z.literal('AcceptReservedNodeExchange'),
      Version: z.literal('2012-12-01'),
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
    z.object({ Action: z.literal('AcceptReservedNodeExchange'), Version: z.literal('2012-12-01') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
