import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1ValidationSingle: t.procedure
    .input(
      z.object({
        format: z.enum(['json', 'xml']).exactOptional(),
        email: z.string(),
        key: z.string(),
      }),
    )
    .output(z.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
