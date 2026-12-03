import { initTRPC, TRPCError } from '@trpc/server'
import { Schema, SchemaTransformation } from 'effect'
import {
  CollaborationAllowlistExemptTargetSchema,
  CollaborationAllowlistExemptTargetsSchema,
} from '../components'

const t = initTRPC.create()

export const collaborationWhitelistExemptTargetsRouter = t.router({
  getCollaborationWhitelistExemptTargets: t.procedure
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
    .output(Schema.toStandardSchemaV1(CollaborationAllowlistExemptTargetsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollaborationWhitelistExemptTargets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user: Schema.Struct({
            id: Schema.String.annotate({
              description: 'The ID of the user to exempt.',
              jsonSchemaExamples: ['23522323'],
            }),
          }).annotate({ description: 'The user to exempt.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CollaborationAllowlistExemptTargetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollaborationWhitelistExemptTargetsCollaborationWhitelistExemptTargetId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ collaboration_whitelist_exempt_target_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CollaborationAllowlistExemptTargetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCollaborationWhitelistExemptTargetsCollaborationWhitelistExemptTargetId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ collaboration_whitelist_exempt_target_id: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
