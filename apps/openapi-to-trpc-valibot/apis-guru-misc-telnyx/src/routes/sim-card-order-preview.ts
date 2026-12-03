import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SIMCardOrderPreviewSchema } from '../components'

const t = initTRPC.create()

export const simCardOrderPreviewRouter = t.router({
  postSimCardOrderPreview: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
