import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FormatEnumSchema, LangEnumSchema } from '../components'

const t = initTRPC.create()

export const schemaRouter = t.router({
  getSchema: t.procedure
    .input(
      z.object({ format: FormatEnumSchema.exactOptional(), lang: LangEnumSchema.exactOptional() }),
    )
    .output(z.record(z.string(), z.any()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
