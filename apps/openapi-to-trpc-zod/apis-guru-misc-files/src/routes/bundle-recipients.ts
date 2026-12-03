import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { BundleRecipientEntitySchema } from '../components'

const t = initTRPC.create()

export const bundleRecipientsRouter = t.router({
  getBundleRecipients: t.procedure
    .input(
      z.object({
        user_id: z.int32().exactOptional(),
        cursor: z.string().exactOptional(),
        per_page: z.int32().exactOptional(),
        sort_by: z.object({}).exactOptional(),
        filter: z.object({}).exactOptional(),
        filter_gt: z.object({}).exactOptional(),
        filter_gteq: z.object({}).exactOptional(),
        filter_like: z.object({}).exactOptional(),
        filter_lt: z.object({}).exactOptional(),
        filter_lteq: z.object({}).exactOptional(),
        bundle_id: z.int32(),
      }),
    )
    .output(z.array(BundleRecipientEntitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBundleRecipients: t.procedure.output(BundleRecipientEntitySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
