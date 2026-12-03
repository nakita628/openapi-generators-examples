import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const attachmentRouter = t.router({
  getAttachmentLawRevisionId: t.procedure
    .input(z.object({ law_revision_id: z.string(), src: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
