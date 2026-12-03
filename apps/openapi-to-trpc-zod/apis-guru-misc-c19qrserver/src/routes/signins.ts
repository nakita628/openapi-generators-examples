import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SigninSchema } from '../components'

const t = initTRPC.create()

export const signinsRouter = t.router({
  getSignins: t.procedure
    .input(
      z.object({
        less_than: z.int().exactOptional(),
        return_count: z.int().min(1).max(100).default(100).exactOptional(),
      }),
    )
    .output(z.array(SigninSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
