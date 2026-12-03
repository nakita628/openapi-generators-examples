import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const onvifRouter = t.router({
  getOnvifProbe: t.procedure
    .input(
      z.object({
        host: z.string().exactOptional(),
        port: z.int().default(80).exactOptional(),
        username: z.string().default('').exactOptional(),
        password: z.string().default('').exactOptional(),
        test: z.boolean().default(false).exactOptional(),
        auth_type: z.string().default('basic').exactOptional(),
      }),
    )
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
