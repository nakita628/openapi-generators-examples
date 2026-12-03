import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const rangeRouter = t.router({
  getRangeNumbytes: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ numbytes: Schema.Number.check(Schema.isInt()) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
