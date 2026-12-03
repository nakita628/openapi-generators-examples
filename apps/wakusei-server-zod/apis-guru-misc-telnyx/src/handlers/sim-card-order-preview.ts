import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      address_id: z
        .string()
        .meta({
          description: 'Uniquely identifies the address for the order.',
          examples: ['1293384261075731499'],
        }),
      quantity: z
        .int()
        .min(1)
        .meta({
          description:
            'The amount of SIM cards that the user would like to purchase in the SIM card order.',
          examples: [21],
        }),
    }),
  )
  .output(z.object({ data: SIMCardOrderPreviewSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
