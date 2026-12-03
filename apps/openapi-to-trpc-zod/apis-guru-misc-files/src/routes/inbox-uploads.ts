import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { InboxUploadEntitySchema } from '../components'

const t = initTRPC.create()

export const inboxUploadsRouter = t.router({
  getInboxUploads: t.procedure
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
        inbox_registration_id: z.int32().exactOptional(),
        inbox_id: z.int32().exactOptional(),
      }),
    )
    .output(z.array(InboxUploadEntitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
