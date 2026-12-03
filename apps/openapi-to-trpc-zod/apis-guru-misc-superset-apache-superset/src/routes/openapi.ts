import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const openapiRouter = t.router({
  getOpenapiVersionOpenapi: t.procedure
    .input(z.object({ version: z.string() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
