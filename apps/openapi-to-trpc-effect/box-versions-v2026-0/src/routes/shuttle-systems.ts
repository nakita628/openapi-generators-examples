import { initTRPC, TRPCError } from '@trpc/server'
import { Schema, SchemaTransformation } from 'effect'
import {
  ShuttleAgentCredentialsSchema,
  ShuttleSystemCreateRequestSchema,
  ShuttleSystemSchema,
  ShuttleSystemsSchema,
} from '../components'

const t = initTRPC.create()

export const shuttleSystemsRouter = t.router({
  getShuttleSystems: t.procedure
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
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ShuttleSystemsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postShuttleSystems: t.procedure
    .input(Schema.toStandardSchemaV1(ShuttleSystemCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(ShuttleSystemSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShuttleSystemsShuttleSystemId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ shuttle_system_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ShuttleSystemSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putShuttleSystemsShuttleSystemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          shuttle_system_id: Schema.String,
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({
              description: 'The updated display name for the shuttle system.',
              jsonSchemaExamples: ['NYC File Server (Primary)'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ShuttleSystemSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteShuttleSystemsShuttleSystemId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ shuttle_system_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postShuttleSystemsShuttleSystemIdIssueRegistrationToken: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ shuttle_system_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ShuttleAgentCredentialsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
