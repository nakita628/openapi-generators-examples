import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PolicySchema, ShareSchema } from '../components'

const t = initTRPC.create()

export const sharesCreateRouter = t.router({
  postSharesCreate: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Union([Schema.Unknown, Schema.Unknown])))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(ShareSchema),
          policies: Schema.optionalKey(Schema.Array(PolicySchema)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
