import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const userdataRouter = t.router({
  postUserdataValidate: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ userdata: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
