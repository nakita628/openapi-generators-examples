import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  HubCreateRequestSchema,
  HubItemOperationSchema,
  HubItemsManageResponseSchema,
  HubSchema,
  HubsSchema,
} from '../components'

const t = initTRPC.create()

export const hubsRouter = t.router({
  getHubs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.optionalKey(Schema.String),
          scope: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          sort: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('relevance'))),
          direction: Schema.optionalKey(Schema.Literals(['ASC', 'DESC'])),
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
    .output(Schema.toStandardSchemaV1(HubsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHubs: t.procedure
    .input(Schema.toStandardSchemaV1(HubCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(HubSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHubsHubId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ hub_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(HubSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putHubsHubId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          hub_id: Schema.String,
          title: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({
              description:
                'Title of the Box Hub. It cannot be empty and should be less than 50 characters.',
              jsonSchemaExamples: ['Hub Title'],
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Description of the Box Hub.',
              jsonSchemaExamples: ['This is a description of the Box Hub.'],
            }),
          ),
          is_ai_enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indicates if AI features are enabled for the Box Hub.',
              jsonSchemaExamples: [true],
            }),
          ),
          is_collaboration_restricted_to_enterprise: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indicates if collaboration is restricted to the enterprise.',
              jsonSchemaExamples: [true],
            }),
          ),
          can_non_owners_invite: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indicates if non-owners can invite others to the Box Hub.',
              jsonSchemaExamples: [true],
            }),
          ),
          can_shared_link_be_created: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indicates if a shared link can be created for the Box Hub.',
              jsonSchemaExamples: [true],
            }),
          ),
          can_public_shared_link_be_created: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indicates if a public shared link can be created for the Box Hub.',
              jsonSchemaExamples: [true],
            }),
          ),
          copy_hub_access: Schema.optionalKey(
            Schema.Literals(['all', 'company', 'none']).annotate({
              description:
                'Specifies who is allowed to copy the Box Hub.\n\n* `all` - Any user with access to the Hub can copy it.\n* `company` - Only users within the same enterprise as the Hub can copy it.\n* `none` - No one can copy the Hub.',
              jsonSchemaExamples: ['company'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HubSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteHubsHubId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ hub_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHubsHubIdCopy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          hub_id: Schema.String,
          title: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({
              description:
                'Title of the Box Hub. It cannot be empty and should be less than 50 characters.',
              jsonSchemaExamples: ['Hub Title'],
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Description of the Box Hub.',
              jsonSchemaExamples: ['This is a description of the Box Hub.'],
            }),
          ),
          include_items: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If true, the items which the user has Editor or Owner access to in the original Box Hub will be copied to the new Box Hub.\nDefaults to false.',
              jsonSchemaExamples: [true],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HubSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHubsHubIdManageItems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          hub_id: Schema.String,
          operations: Schema.optionalKey(
            Schema.Array(HubItemOperationSchema).annotate({
              description: 'List of operations to perform on Box Hub items.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HubItemsManageResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
