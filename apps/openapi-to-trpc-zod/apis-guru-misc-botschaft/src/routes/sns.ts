import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SnsMessageRequestSchema } from '../components'

const t = initTRPC.create()

export const snsRouter = t.router({
  getSns: t.procedure
    .input(
      z.object({ message: z.string().exactOptional(), base64_message: z.string().exactOptional() }),
    )
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSns: t.procedure
    .input(SnsMessageRequestSchema)
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
