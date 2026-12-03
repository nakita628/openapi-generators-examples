import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { As2OutgoingMessageEntitySchema } from '../components'

const t = initTRPC.create()

export const as2OutgoingMessagesRouter = t.router({
  getAs2OutgoingMessages: t.procedure
    .input(
      z.object({
        cursor: z.string().exactOptional(),
        per_page: z.int32().exactOptional(),
        sort_by: z.object({}).exactOptional(),
        filter: z.object({}).exactOptional(),
        filter_gt: z.object({}).exactOptional(),
        filter_gteq: z.object({}).exactOptional(),
        filter_like: z.object({}).exactOptional(),
        filter_lt: z.object({}).exactOptional(),
        filter_lteq: z.object({}).exactOptional(),
        as2_partner_id: z.int32().exactOptional(),
      }),
    )
    .output(z.array(As2OutgoingMessageEntitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
