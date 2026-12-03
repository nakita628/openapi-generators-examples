import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const outlineSchemaRouter = t.router({
  getOutlineSchemaSchemaVersionStoryOutlineJson: t.procedure
    .input(v.object({ schema_version: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
