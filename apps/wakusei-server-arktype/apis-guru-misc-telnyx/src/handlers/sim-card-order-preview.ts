import { os } from '@orpc/server'
import { type } from 'arktype'
import { SIMCardOrderPreviewSchema } from '../components'

export const postSimCardOrderPreview = os
  .route({
    method: 'POST',
    path: '/sim_card_order_preview',
    tags: ['SIM Card Orders'],
    summary: 'Preview SIM card orders',
    description: 'Preview SIM card order purchases.',
    successStatus: 202,
    successDescription: 'Successful response',
  })
  .input(
    type({
      address_id: type('string').describe('Uniquely identifies the address for the order.'),
      quantity: type('number.integer >= 1').describe(
        'The amount of SIM cards that the user would like to purchase in the SIM card order.',
      ),
    }),
  )
  .output(type({ 'data?': SIMCardOrderPreviewSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
