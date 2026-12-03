import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  SignRequestCreateRequestSchema,
  SignRequestSchema,
  SignRequestsSchema,
} from '../components'

const t = initTRPC.create()

export const signRequestsRouter = t.router({
  postSignRequestsSignRequestIdCancel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sign_request_id: Schema.String,
          reason: Schema.optionalKey(
            Schema.String.annotate({
              description: 'An optional reason for cancelling the sign request.',
              jsonSchemaExamples: ['Project cancelled'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SignRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSignRequestsSignRequestIdResend: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ sign_request_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSignRequestsSignRequestId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ sign_request_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(SignRequestSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSignRequests: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          marker: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isLessThanOrEqualToBigInt(1000n),
              ),
          ),
          senders: Schema.optionalKey(Schema.Array(Schema.String)),
          shared_requests: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SignRequestsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSignRequests: t.procedure
    .input(Schema.toStandardSchemaV1(SignRequestCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(SignRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
