import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FormatEnumSchema, LangEnumSchema } from '../components'

const t = initTRPC.create()

export const schemaRouter = t.router({
  getSchema: t.procedure
    .input(v.partial(v.object({ format: FormatEnumSchema, lang: LangEnumSchema })))
    .output(v.record(v.string(), v.any()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
