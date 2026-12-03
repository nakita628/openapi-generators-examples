import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const attachmentsRedirectRouter = t.router({
  postAttachmentsRedirect: t.procedure
    .input(
      z.object({ id: z.uuid().meta({ description: 'Unique identifier for the attachment.' }) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
