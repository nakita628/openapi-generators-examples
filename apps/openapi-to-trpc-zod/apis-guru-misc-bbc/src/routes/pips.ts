import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { NitroSchema } from '../components'

const t = initTRPC.create()

export const pipsRouter = t.router({
  getPips: t.procedure
    .input(
      z.object({
        page: z.int().min(1).default(1).exactOptional(),
        page_size: z.int().max(300).default(10).exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(NitroSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
