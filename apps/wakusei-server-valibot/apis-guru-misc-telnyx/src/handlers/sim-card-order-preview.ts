import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      address_id: v.pipe(
        v.string(),
        v.description('Uniquely identifies the address for the order.'),
        v.metadata({ examples: ['1293384261075731499'] }),
      ),
      quantity: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1)),
        v.description(
          'The amount of SIM cards that the user would like to purchase in the SIM card order.',
        ),
        v.metadata({ examples: [21] }),
      ),
    }),
  )
  .output(v.partial(v.object({ data: SIMCardOrderPreviewSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
