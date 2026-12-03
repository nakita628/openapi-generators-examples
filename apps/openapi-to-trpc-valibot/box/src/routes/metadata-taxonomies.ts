import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        key: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(256)),
            v.description(
              'The taxonomy key. If it is not provided in the request body, it will be \ngenerated from the `displayName`. The `displayName` would be converted \nto lower case, and all spaces and non-alphanumeric characters replaced \nwith underscores.',
            ),
            v.metadata({ examples: ['geography'] }),
          ),
        ),
        displayName: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(4096)),
          v.description('The display name of the taxonomy.'),
          v.metadata({ examples: ['Geography'] }),
        ),
        namespace: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(4096)),
          v.description('The namespace of the metadata taxonomy to create.'),
          v.metadata({ examples: ['enterprise_123456'] }),
        ),
      }),
    )
    .output(MetadataTaxonomySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetadataTaxonomiesNamespace: t.procedure
    .input(
      v.object({
        namespace: v.string(),
        marker: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
      }),
    )
    .output(MetadataTaxonomiesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetadataTaxonomiesNamespaceTaxonomyKey: t.procedure
    .input(v.object({ namespace: v.string(), taxonomy_key: v.string() }))
    .output(MetadataTaxonomySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMetadataTaxonomiesNamespaceTaxonomyKey: t.procedure
    .input(v.object({ namespace: v.string(), taxonomy_key: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMetadataTaxonomiesNamespaceTaxonomyKey: t.procedure
    .input(
      v.object({
        namespace: v.string(),
        taxonomy_key: v.string(),
        displayName: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(4096)),
          v.description('The display name of the taxonomy.'),
          v.metadata({ examples: ['Geography'] }),
        ),
      }),
    )
    .output(MetadataTaxonomySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMetadataTaxonomiesNamespaceTaxonomyKeyLevels: t.procedure
    .input(
      v.object({
        namespace: v.string(),
        taxonomy_key: v.string(),
        body: v.pipe(
          v.array(MetadataTaxonomyLevelSchema),
          v.description('An array of metadata taxonomy levels to be created.'),
        ),
      }),
    )
    .output(MetadataTaxonomyLevelsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMetadataTaxonomiesNamespaceTaxonomyKeyLevelsLevelIndex: t.procedure
    .input(
      v.object({
        namespace: v.string(),
        taxonomy_key: v.string(),
        level_index: v.pipe(v.number(), v.integer()),
        displayName: v.pipe(
          v.string(),
          v.description('The display name of the taxonomy level.'),
          v.metadata({ examples: ['France'] }),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('The description of the taxonomy level.'),
            v.metadata({ examples: ['French Republic'] }),
          ),
        ),
      }),
    )
    .output(MetadataTaxonomyLevelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMetadataTaxonomiesNamespaceTaxonomyKeyLevelsAppend: t.procedure
    .input(
      v.object({
        namespace: v.string(),
        taxonomy_key: v.string(),
        displayName: v.pipe(
          v.string(),
          v.description('The display name of the taxonomy level.'),
          v.metadata({ examples: ['France'] }),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('The description of the taxonomy level.'),
            v.metadata({ examples: ['French Republic'] }),
          ),
        ),
      }),
    )
    .output(MetadataTaxonomyLevelsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMetadataTaxonomiesNamespaceTaxonomyKeyLevelsTrim: t.procedure
    .input(v.object({ namespace: v.string(), taxonomy_key: v.string() }))
    .output(MetadataTaxonomyLevelsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetadataTaxonomiesNamespaceTaxonomyKeyNodes: t.procedure
    .input(
      v.object({
        namespace: v.string(),
        taxonomy_key: v.string(),
        level: v.optional(v.array(v.pipe(v.number(), v.integer()))),
        parent: v.optional(v.array(v.string())),
        ancestor: v.optional(v.array(v.string())),
        query: v.optional(v.string()),
        'include-total-result-count': v.optional(v.boolean()),
        marker: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
      }),
    )
    .output(MetadataTaxonomyNodesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMetadataTaxonomiesNamespaceTaxonomyKeyNodes: t.procedure
    .input(
      v.object({
        namespace: v.string(),
        taxonomy_key: v.string(),
        displayName: v.pipe(
          v.string(),
          v.description('The display name of the taxonomy node.'),
          v.metadata({ examples: ['France'] }),
        ),
        level: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The level of the taxonomy node.'),
          v.metadata({ examples: [1] }),
        ),
        parentId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The identifier of the parent taxonomy node. \nOmit this field for root-level nodes.',
            ),
            v.metadata({ examples: ['99df4513-7102-4896-8228-94635ee9d330'] }),
          ),
        ),
      }),
    )
    .output(MetadataTaxonomyNodeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetadataTaxonomiesNamespaceTaxonomyKeyNodesNodeId: t.procedure
    .input(v.object({ namespace: v.string(), taxonomy_key: v.string(), node_id: v.string() }))
    .output(MetadataTaxonomyNodeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMetadataTaxonomiesNamespaceTaxonomyKeyNodesNodeId: t.procedure
    .input(v.object({ namespace: v.string(), taxonomy_key: v.string(), node_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMetadataTaxonomiesNamespaceTaxonomyKeyNodesNodeId: t.procedure
    .input(
      v.object({
        namespace: v.string(),
        taxonomy_key: v.string(),
        node_id: v.string(),
        displayName: v.optional(
          v.pipe(
            v.string(),
            v.description('The display name of the taxonomy node.'),
            v.metadata({ examples: ['France'] }),
          ),
        ),
      }),
    )
    .output(MetadataTaxonomyNodeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
