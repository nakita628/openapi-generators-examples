import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ZoneRulesSchema } from '../components'

const t = initTRPC.create()

export const notQuiteCircularRouter = t.router({
  postNotQuiteCircular: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ rules: Schema.optionalKey(ZoneRulesSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
