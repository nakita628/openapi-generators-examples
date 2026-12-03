import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ApplicationsApiUsageSchema, ApplicationsApplicationSchema } from '../components'

const t = initTRPC.create()

export const AppRouter = t.router({
  getAppApiUsageApplicationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          applicationId: Schema.Number.check(Schema.isInt32()),
          end: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          start: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Response: Schema.optionalKey(ApplicationsApiUsageSchema),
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
  getAppFirstParty: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Response: Schema.optionalKey(Schema.Array(ApplicationsApplicationSchema)),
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
