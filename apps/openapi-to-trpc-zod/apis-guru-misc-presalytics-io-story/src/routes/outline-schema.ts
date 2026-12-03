import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const outlineSchemaRouter = t.router({
  getOutlineSchemaSchemaVersionStoryOutlineJson: t.procedure
    .input(z.object({ schema_version: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
