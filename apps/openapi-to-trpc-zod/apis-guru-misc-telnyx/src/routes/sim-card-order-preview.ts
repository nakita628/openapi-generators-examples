import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SIMCardOrderPreviewSchema } from '../components'

const t = initTRPC.create()

export const simCardOrderPreviewRouter = t.router({
  postSimCardOrderPreview: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
