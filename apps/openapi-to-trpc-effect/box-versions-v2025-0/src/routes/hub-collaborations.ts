import { initTRPC, TRPCError } from '@trpc/server'
import { Schema, SchemaTransformation } from 'effect'
import {
  HubCollaborationCreateRequestSchema,
  HubCollaborationSchema,
  HubCollaborationsSchema,
} from '../components'

const t = initTRPC.create()

export const hubCollaborationsRouter = t.router({
  getHubCollaborations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          hub_id: Schema.String,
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
    .output(Schema.toStandardSchemaV1(HubCollaborationsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHubCollaborations: t.procedure
    .input(Schema.toStandardSchemaV1(HubCollaborationCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(HubCollaborationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHubCollaborationsHubCollaborationId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ hub_collaboration_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(HubCollaborationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putHubCollaborationsHubCollaborationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          hub_collaboration_id: Schema.String,
          role: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The level of access granted to a Box Hub.\nPossible values are `editor`, `viewer`, and `co-owner`.',
              jsonSchemaExamples: ['editor'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HubCollaborationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteHubCollaborationsHubCollaborationId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ hub_collaboration_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
