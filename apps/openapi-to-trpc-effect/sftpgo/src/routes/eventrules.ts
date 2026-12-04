import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { ApiResponseSchema, EventRuleMinimalSchema, EventRuleSchema } from '../components'

const t = initTRPC.create()

export const eventrulesRouter = t.router({
  getEventrules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(500),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          order: Schema.optionalKey(
            Schema.Literals(['ASC', 'DESC']).annotate({ jsonSchemaExamples: ['ASC'] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(EventRuleSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventrules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          confidential_data: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          body: EventRuleMinimalSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EventRuleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventrulesName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          confidential_data: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EventRuleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEventrulesName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ name: Schema.String, body: EventRuleMinimalSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEventrulesName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })))
    .output(Schema.toStandardSchemaV1(ApiResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventrulesRunName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })))
    .output(Schema.toStandardSchemaV1(ApiResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
