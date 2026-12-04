import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  ApiResponseSchema,
  BaseEventActionOptionsSchema,
  BaseEventActionSchema,
  EventActionTypesSchema,
} from '../components'

const t = initTRPC.create()

export const eventactionsRouter = t.router({
  getEventactions: t.procedure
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
    .output(Schema.toStandardSchemaV1(Schema.Array(BaseEventActionSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventactions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          confidential_data: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          name: Schema.optionalKey(Schema.String.annotate({ description: 'unique name' })),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'optional description' }),
          ),
          type: Schema.optionalKey(EventActionTypesSchema),
          options: Schema.optionalKey(BaseEventActionOptionsSchema),
          rules: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'list of event rules names associated with this action',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BaseEventActionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventactionsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          confidential_data: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BaseEventActionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEventactionsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'optional description' }),
          ),
          type: Schema.optionalKey(EventActionTypesSchema),
          options: Schema.optionalKey(BaseEventActionOptionsSchema),
          rules: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'list of event rules names associated with this action',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEventactionsName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })))
    .output(Schema.toStandardSchemaV1(ApiResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
