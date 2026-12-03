import { initTRPC, TRPCError } from '@trpc/server'
import { Schema, SchemaTransformation } from 'effect'
import {
  MetadataTaxonomiesSchema,
  MetadataTaxonomyLevelSchema,
  MetadataTaxonomyLevelsSchema,
  MetadataTaxonomyNodeSchema,
  MetadataTaxonomyNodesSchema,
  MetadataTaxonomySchema,
} from '../components'

const t = initTRPC.create()

export const metadataTaxonomiesRouter = t.router({
  postMetadataTaxonomies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ).annotate({
              description:
                'The taxonomy key. If it is not provided in the request body, it will be \ngenerated from the `displayName`. The `displayName` would be converted \nto lower case, and all spaces and non-alphanumeric characters replaced \nwith underscores.',
              jsonSchemaExamples: ['geography'],
            }),
          ),
          displayName: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 4096, {
              expected: 'a string of at most 4096 characters',
            }),
          ).annotate({
            description: 'The display name of the taxonomy.',
            jsonSchemaExamples: ['Geography'],
          }),
          namespace: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 4096, {
              expected: 'a string of at most 4096 characters',
            }),
          ).annotate({
            description: 'The namespace of the metadata taxonomy to create.',
            jsonSchemaExamples: ['enterprise_123456'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MetadataTaxonomySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetadataTaxonomiesNamespace: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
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
    .output(Schema.toStandardSchemaV1(MetadataTaxonomiesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetadataTaxonomiesNamespaceTaxonomyKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ namespace: Schema.String, taxonomy_key: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MetadataTaxonomySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMetadataTaxonomiesNamespaceTaxonomyKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ namespace: Schema.String, taxonomy_key: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMetadataTaxonomiesNamespaceTaxonomyKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          taxonomy_key: Schema.String,
          displayName: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 4096, {
              expected: 'a string of at most 4096 characters',
            }),
          ).annotate({
            description: 'The display name of the taxonomy.',
            jsonSchemaExamples: ['Geography'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MetadataTaxonomySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMetadataTaxonomiesNamespaceTaxonomyKeyLevels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          taxonomy_key: Schema.String,
          body: Schema.Array(MetadataTaxonomyLevelSchema).annotate({
            description: 'An array of metadata taxonomy levels to be created.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MetadataTaxonomyLevelsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMetadataTaxonomiesNamespaceTaxonomyKeyLevelsLevelIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          taxonomy_key: Schema.String,
          level_index: Schema.Number.check(Schema.isInt()),
          displayName: Schema.String.annotate({
            description: 'The display name of the taxonomy level.',
            jsonSchemaExamples: ['France'],
          }),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The description of the taxonomy level.',
              jsonSchemaExamples: ['French Republic'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MetadataTaxonomyLevelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMetadataTaxonomiesNamespaceTaxonomyKeyLevelsAppend: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          taxonomy_key: Schema.String,
          displayName: Schema.String.annotate({
            description: 'The display name of the taxonomy level.',
            jsonSchemaExamples: ['France'],
          }),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The description of the taxonomy level.',
              jsonSchemaExamples: ['French Republic'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MetadataTaxonomyLevelsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMetadataTaxonomiesNamespaceTaxonomyKeyLevelsTrim: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ namespace: Schema.String, taxonomy_key: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MetadataTaxonomyLevelsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetadataTaxonomiesNamespaceTaxonomyKeyNodes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          taxonomy_key: Schema.String,
          level: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
          parent: Schema.optionalKey(Schema.Array(Schema.String)),
          ancestor: Schema.optionalKey(Schema.Array(Schema.String)),
          query: Schema.optionalKey(Schema.String),
          'include-total-result-count': Schema.optionalKey(Schema.Boolean),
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
    .output(Schema.toStandardSchemaV1(MetadataTaxonomyNodesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMetadataTaxonomiesNamespaceTaxonomyKeyNodes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          taxonomy_key: Schema.String,
          displayName: Schema.String.annotate({
            description: 'The display name of the taxonomy node.',
            jsonSchemaExamples: ['France'],
          }),
          level: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The level of the taxonomy node.',
            jsonSchemaExamples: [1],
          }),
          parentId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The identifier of the parent taxonomy node. \nOmit this field for root-level nodes.',
              jsonSchemaExamples: ['99df4513-7102-4896-8228-94635ee9d330'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MetadataTaxonomyNodeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetadataTaxonomiesNamespaceTaxonomyKeyNodesNodeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          taxonomy_key: Schema.String,
          node_id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MetadataTaxonomyNodeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMetadataTaxonomiesNamespaceTaxonomyKeyNodesNodeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          taxonomy_key: Schema.String,
          node_id: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMetadataTaxonomiesNamespaceTaxonomyKeyNodesNodeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          taxonomy_key: Schema.String,
          node_id: Schema.String,
          displayName: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The display name of the taxonomy node.',
              jsonSchemaExamples: ['France'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MetadataTaxonomyNodeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
