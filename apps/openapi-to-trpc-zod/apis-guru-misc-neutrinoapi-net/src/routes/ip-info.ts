import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { IPInfoResponseSchema } from '../components'

const t = initTRPC.create()

export const ipInfoRouter = t.router({
  getIpInfo: t.procedure
    .input(
      z.object({ ip: z.string(), 'reverse-lookup': z.boolean().default(false).exactOptional() }),
    )
    .output(IPInfoResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
