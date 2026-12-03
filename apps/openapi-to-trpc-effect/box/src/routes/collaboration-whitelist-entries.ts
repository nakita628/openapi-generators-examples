import { initTRPC, TRPCError } from '@trpc/server'
import { Schema, SchemaTransformation } from 'effect'
import {
  CollaborationAllowlistEntriesSchema,
  CollaborationAllowlistEntrySchema,
} from '../components'

const t = initTRPC.create()

export const collaborationWhitelistEntriesRouter = t.router({
  getCollaborationWhitelistEntries: t.procedure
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
    .output(Schema.toStandardSchemaV1(CollaborationAllowlistEntriesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollaborationWhitelistEntries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain: Schema.String.annotate({
            description: 'The domain to add to the list of allowed domains.',
            jsonSchemaExamples: ['example.com'],
          }),
          direction: Schema.Literals(['inbound', 'outbound', 'both']).annotate({
            description: 'The direction in which to allow collaborations.',
            jsonSchemaExamples: ['inbound'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CollaborationAllowlistEntrySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollaborationWhitelistEntriesCollaborationWhitelistEntryId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ collaboration_whitelist_entry_id: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(CollaborationAllowlistEntrySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCollaborationWhitelistEntriesCollaborationWhitelistEntryId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ collaboration_whitelist_entry_id: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
