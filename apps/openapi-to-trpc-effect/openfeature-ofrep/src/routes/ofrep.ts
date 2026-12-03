import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  BulkEvaluationSuccessSchema,
  ContextSchema,
  ServerEvaluationSuccessSchema,
} from '../components'

const t = initTRPC.create()

export const ofrepRouter = t.router({
  postOfrepV1EvaluateFlagsKey: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, context: ContextSchema })))
    .output(Schema.toStandardSchemaV1(ServerEvaluationSuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOfrepV1EvaluateFlags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          flagConfigEtag: Schema.optionalKey(Schema.String),
          flagConfigLastModified: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ]),
          ),
          context: ContextSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BulkEvaluationSuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
