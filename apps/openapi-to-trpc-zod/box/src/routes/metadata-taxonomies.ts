import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        key: z
          .string()
          .max(256)
          .meta({
            description:
              'The taxonomy key. If it is not provided in the request body, it will be \ngenerated from the `displayName`. The `displayName` would be converted \nto lower case, and all spaces and non-alphanumeric characters replaced \nwith underscores.',
            examples: ['geography'],
          })
          .exactOptional(),
        displayName: z
          .string()
          .max(4096)
          .meta({ description: 'The display name of the taxonomy.', examples: ['Geography'] }),
        namespace: z
          .string()
          .max(4096)
          .meta({
            description: 'The namespace of the metadata taxonomy to create.',
            examples: ['enterprise_123456'],
          }),
      }),
    )
    .output(MetadataTaxonomySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetadataTaxonomiesNamespace: t.procedure
    .input(
      z.object({
        namespace: z.string(),
        marker: z.string().exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().max(1000n))
          .exactOptional(),
      }),
    )
    .output(MetadataTaxonomiesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetadataTaxonomiesNamespaceTaxonomyKey: t.procedure
    .input(z.object({ namespace: z.string(), taxonomy_key: z.string() }))
    .output(MetadataTaxonomySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMetadataTaxonomiesNamespaceTaxonomyKey: t.procedure
    .input(z.object({ namespace: z.string(), taxonomy_key: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMetadataTaxonomiesNamespaceTaxonomyKey: t.procedure
    .input(
      z.object({
        namespace: z.string(),
        taxonomy_key: z.string(),
        displayName: z
          .string()
          .max(4096)
          .meta({ description: 'The display name of the taxonomy.', examples: ['Geography'] }),
      }),
    )
    .output(MetadataTaxonomySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMetadataTaxonomiesNamespaceTaxonomyKeyLevels: t.procedure
    .input(
      z.object({
        namespace: z.string(),
        taxonomy_key: z.string(),
        body: z
          .array(MetadataTaxonomyLevelSchema)
          .meta({ description: 'An array of metadata taxonomy levels to be created.' }),
      }),
    )
    .output(MetadataTaxonomyLevelsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMetadataTaxonomiesNamespaceTaxonomyKeyLevelsLevelIndex: t.procedure
    .input(
      z.object({
        namespace: z.string(),
        taxonomy_key: z.string(),
        level_index: z.int(),
        displayName: z
          .string()
          .meta({ description: 'The display name of the taxonomy level.', examples: ['France'] }),
        description: z
          .string()
          .meta({
            description: 'The description of the taxonomy level.',
            examples: ['French Republic'],
          })
          .exactOptional(),
      }),
    )
    .output(MetadataTaxonomyLevelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMetadataTaxonomiesNamespaceTaxonomyKeyLevelsAppend: t.procedure
    .input(
      z.object({
        namespace: z.string(),
        taxonomy_key: z.string(),
        displayName: z
          .string()
          .meta({ description: 'The display name of the taxonomy level.', examples: ['France'] }),
        description: z
          .string()
          .meta({
            description: 'The description of the taxonomy level.',
            examples: ['French Republic'],
          })
          .exactOptional(),
      }),
    )
    .output(MetadataTaxonomyLevelsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMetadataTaxonomiesNamespaceTaxonomyKeyLevelsTrim: t.procedure
    .input(z.object({ namespace: z.string(), taxonomy_key: z.string() }))
    .output(MetadataTaxonomyLevelsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetadataTaxonomiesNamespaceTaxonomyKeyNodes: t.procedure
    .input(
      z.object({
        namespace: z.string(),
        taxonomy_key: z.string(),
        level: z.array(z.int()).exactOptional(),
        parent: z.array(z.string()).exactOptional(),
        ancestor: z.array(z.string()).exactOptional(),
        query: z.string().exactOptional(),
        'include-total-result-count': z.boolean().exactOptional(),
        marker: z.string().exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().max(1000n))
          .exactOptional(),
      }),
    )
    .output(MetadataTaxonomyNodesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMetadataTaxonomiesNamespaceTaxonomyKeyNodes: t.procedure
    .input(
      z.object({
        namespace: z.string(),
        taxonomy_key: z.string(),
        displayName: z
          .string()
          .meta({ description: 'The display name of the taxonomy node.', examples: ['France'] }),
        level: z.int().meta({ description: 'The level of the taxonomy node.', examples: [1] }),
        parentId: z
          .string()
          .meta({
            description:
              'The identifier of the parent taxonomy node. \nOmit this field for root-level nodes.',
            examples: ['99df4513-7102-4896-8228-94635ee9d330'],
          })
          .exactOptional(),
      }),
    )
    .output(MetadataTaxonomyNodeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetadataTaxonomiesNamespaceTaxonomyKeyNodesNodeId: t.procedure
    .input(z.object({ namespace: z.string(), taxonomy_key: z.string(), node_id: z.string() }))
    .output(MetadataTaxonomyNodeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMetadataTaxonomiesNamespaceTaxonomyKeyNodesNodeId: t.procedure
    .input(z.object({ namespace: z.string(), taxonomy_key: z.string(), node_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMetadataTaxonomiesNamespaceTaxonomyKeyNodesNodeId: t.procedure
    .input(
      z.object({
        namespace: z.string(),
        taxonomy_key: z.string(),
        node_id: z.string(),
        displayName: z
          .string()
          .meta({ description: 'The display name of the taxonomy node.', examples: ['France'] })
          .exactOptional(),
      }),
    )
    .output(MetadataTaxonomyNodeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
