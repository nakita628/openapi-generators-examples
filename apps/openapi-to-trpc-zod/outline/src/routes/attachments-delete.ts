import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const attachmentsDeleteRouter = t.router({
  postAttachmentsDelete: t.procedure
    .input(
      z.object({ id: z.uuid().meta({ description: 'Unique identifier for the attachment.' }) }),
    )
    .output(
      z.object({
        success: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
