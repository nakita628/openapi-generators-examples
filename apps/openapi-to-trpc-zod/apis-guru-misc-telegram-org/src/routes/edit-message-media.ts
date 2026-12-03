import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { MessageSchema } from '../components'

const t = initTRPC.create()

export const editMessageMediaRouter = t.router({
  postEditMessageMedia: t.procedure
    .output(
      z.object({
        ok: z.boolean().default(true),
        result: z.union([MessageSchema, z.boolean().default(true)]),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
