import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { MetadataCascadePoliciesSchema, MetadataCascadePolicySchema } from '../components'

const t = initTRPC.create()

export const metadataCascadePoliciesRouter = t.router({
  getMetadataCascadePolicies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          folder_id: Schema.String,
          owner_enterprise_id: Schema.optionalKey(Schema.String),
          marker: Schema.optionalKey(Schema.String),
          offset: Schema.Union([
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
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0n))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MetadataCascadePoliciesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMetadataCascadePolicies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          folder_id: Schema.String.annotate({
            description:
              'The ID of the folder to apply the policy to. This folder will\nneed to already have an instance of the targeted metadata\ntemplate applied to it.',
            jsonSchemaExamples: ['1234567'],
          }),
          scope: Schema.Literals(['global', 'enterprise']).annotate({
            description:
              'The scope of the targeted metadata template. This template will\nneed to already have an instance applied to the targeted folder.',
            jsonSchemaExamples: ['enterprise'],
          }),
          templateKey: Schema.String.annotate({
            description:
              "The key of the targeted metadata template. This template will\nneed to already have an instance applied to the targeted folder.\n\nIn many cases the template key is automatically derived\nof its display name, for example `Contract Template` would\nbecome `contractTemplate`. In some cases the creator of the\ntemplate will have provided its own template key.\n\nPlease [list the templates for an enterprise][list], or\nget all instances on a [file][file] or [folder][folder]\nto inspect a template's key.\n\n[list]: https://developer.box.com/reference/get-metadata-templates-enterprise\n[file]: https://developer.box.com/reference/get-files-id-metadata\n[folder]: https://developer.box.com/reference/get-folders-id-metadata",
            jsonSchemaExamples: ['productInfo'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MetadataCascadePolicySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetadataCascadePoliciesMetadataCascadePolicyId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ metadata_cascade_policy_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(MetadataCascadePolicySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMetadataCascadePoliciesMetadataCascadePolicyId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ metadata_cascade_policy_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMetadataCascadePoliciesMetadataCascadePolicyIdApply: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          metadata_cascade_policy_id: Schema.String,
          conflict_resolution: Schema.Literals(['none', 'overwrite']).annotate({
            description:
              'Describes the desired behavior when dealing with the conflict\nwhere a metadata template already has an instance applied\nto a child.\n\n* `none` will preserve the existing value on the file\n* `overwrite` will force-apply the templates values over\n  any existing values.',
            jsonSchemaExamples: ['none'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
