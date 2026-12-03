import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CommonModelsCoreSystemSchema } from '../components'

const t = initTRPC.create()

export const UserSystemOverridesRouter = t.router({
  getUserSystemOverrides: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Response: Schema.optionalKey(Schema.Record(Schema.String, CommonModelsCoreSystemSchema)),
          ErrorCode: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          ThrottleSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          ErrorStatus: Schema.optionalKey(Schema.String),
          Message: Schema.optionalKey(Schema.String),
          MessageData: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          DetailedErrorTrace: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
