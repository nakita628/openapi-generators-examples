import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const validateForVoiceRouter = t.router({
  postValidateForVoice: t.procedure
    .input(z.object({ number: z.string(), callback: z.url().exactOptional() }))
    .output(
      z.object({
        code: z.string().exactOptional(),
        error: z.string().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
