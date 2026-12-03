import { os } from '@orpc/server'
import * as z from 'zod'
import {
  MetadataTaxonomiesSchema,
  MetadataTaxonomyLevelSchema,
  MetadataTaxonomyLevelsSchema,
  MetadataTaxonomyNodeSchema,
  MetadataTaxonomyNodesSchema,
  MetadataTaxonomySchema,
} from '../components'

export const postMetadataTaxonomies = os
  .route({
    method: 'POST',
    path: '/metadata_taxonomies',
    tags: ['Metadata taxonomies'],
    summary: 'Create metadata taxonomy',
    description: 'Creates a new metadata taxonomy that can be used in\nmetadata templates.',
    successStatus: 201,
    successDescription: 'The schema representing the metadata taxonomy created.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMetadataTaxonomiesNamespace = os
  .route({
    method: 'GET',
    path: '/metadata_taxonomies/{namespace}',
    tags: ['Metadata taxonomies'],
    summary: 'Get metadata taxonomies for namespace',
    description: 'Used to retrieve all metadata taxonomies in a namespace.',
    successDescription:
      'Returns all of the metadata taxonomies within a namespace\nand their corresponding schema.',
  })
  .input(
    z.object({
      namespace: z.string(),
      marker: z.string().exactOptional(),
      limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
    }),
  )
  .output(MetadataTaxonomiesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMetadataTaxonomiesNamespaceTaxonomyKey = os
  .route({
    method: 'GET',
    path: '/metadata_taxonomies/{namespace}/{taxonomy_key}',
    tags: ['Metadata taxonomies'],
    summary: 'Get metadata taxonomy by taxonomy key',
    description: 'Used to retrieve a metadata taxonomy by taxonomy key.',
    successDescription: 'Returns the metadata taxonomy identified by the taxonomy key.',
  })
  .input(z.object({ namespace: z.string(), taxonomy_key: z.string() }))
  .output(MetadataTaxonomySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMetadataTaxonomiesNamespaceTaxonomyKey = os
  .route({
    method: 'DELETE',
    path: '/metadata_taxonomies/{namespace}/{taxonomy_key}',
    tags: ['Metadata taxonomies'],
    summary: 'Remove metadata taxonomy',
    description: 'Delete a metadata taxonomy.\nThis deletion is permanent and cannot be reverted.',
    successStatus: 204,
    successDescription:
      'Returns an empty response when the metadata taxonomy is successfully deleted.',
  })
  .input(z.object({ namespace: z.string(), taxonomy_key: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchMetadataTaxonomiesNamespaceTaxonomyKey = os
  .route({
    method: 'PATCH',
    path: '/metadata_taxonomies/{namespace}/{taxonomy_key}',
    tags: ['Metadata taxonomies'],
    summary: 'Update metadata taxonomy',
    description: 'Updates an existing metadata taxonomy.',
    successDescription: 'The schema representing the updated metadata taxonomy.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMetadataTaxonomiesNamespaceTaxonomyKeyLevels = os
  .route({
    method: 'POST',
    path: '/metadata_taxonomies/{namespace}/{taxonomy_key}/levels',
    tags: ['Metadata taxonomies'],
    summary: 'Create metadata taxonomy levels',
    description: 'Creates new metadata taxonomy levels.',
    successStatus: 201,
    successDescription: 'Returns an array of all taxonomy levels.',
  })
  .input(z.object({ namespace: z.string(), taxonomy_key: z.string() }))
  .output(MetadataTaxonomyLevelsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchMetadataTaxonomiesNamespaceTaxonomyKeyLevelsLevelIndex = os
  .route({
    method: 'PATCH',
    path: '/metadata_taxonomies/{namespace}/{taxonomy_key}/levels/{level_index}',
    tags: ['Metadata taxonomies'],
    summary: 'Update metadata taxonomy level',
    description: 'Updates an existing metadata taxonomy level.',
    successDescription: 'The updated taxonomy level.',
  })
  .input(
    z.object({
      namespace: z.string(),
      taxonomy_key: z.string(),
      level_index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMetadataTaxonomiesNamespaceTaxonomyKeyLevelsAppend = os
  .route({
    method: 'POST',
    path: '/metadata_taxonomies/{namespace}/{taxonomy_key}/levels:append',
    tags: ['Metadata taxonomies'],
    summary: 'Add metadata taxonomy level',
    description:
      'Creates a new metadata taxonomy level and appends it to the existing levels.\nIf there are no levels defined yet, this will create the first level.',
    successStatus: 201,
    successDescription: 'Returns an array of all taxonomy levels.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMetadataTaxonomiesNamespaceTaxonomyKeyLevelsTrim = os
  .route({
    method: 'POST',
    path: '/metadata_taxonomies/{namespace}/{taxonomy_key}/levels:trim',
    tags: ['Metadata taxonomies'],
    summary: 'Delete metadata taxonomy level',
    description: 'Deletes the last level of the metadata taxonomy.',
    successDescription: 'Returns an array of all taxonomy levels.',
  })
  .input(z.object({ namespace: z.string(), taxonomy_key: z.string() }))
  .output(MetadataTaxonomyLevelsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMetadataTaxonomiesNamespaceTaxonomyKeyNodes = os
  .route({
    method: 'GET',
    path: '/metadata_taxonomies/{namespace}/{taxonomy_key}/nodes',
    tags: ['Metadata taxonomies'],
    summary: 'List metadata taxonomy nodes',
    description:
      'Used to retrieve metadata taxonomy nodes based on the parameters specified. \nResults are sorted in lexicographic order unless a `query` parameter is passed. \nWith a `query` parameter specified, results are sorted in order of relevance.',
    successDescription: 'Returns a list of the taxonomy nodes that match the specified parameters.',
  })
  .input(
    z.object({
      namespace: z.string(),
      taxonomy_key: z.string(),
      level: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
          ),
        )
        .exactOptional(),
      parent: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      ancestor: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      query: z.string().exactOptional(),
      'include-total-result-count': z.stringbool().exactOptional(),
      marker: z.string().exactOptional(),
      limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
    }),
  )
  .output(MetadataTaxonomyNodesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMetadataTaxonomiesNamespaceTaxonomyKeyNodes = os
  .route({
    method: 'POST',
    path: '/metadata_taxonomies/{namespace}/{taxonomy_key}/nodes',
    tags: ['Metadata taxonomies'],
    summary: 'Create metadata taxonomy node',
    description: 'Creates a new metadata taxonomy node.',
    successStatus: 201,
    successDescription: 'The schema representing the taxonomy node created.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMetadataTaxonomiesNamespaceTaxonomyKeyNodesNodeId = os
  .route({
    method: 'GET',
    path: '/metadata_taxonomies/{namespace}/{taxonomy_key}/nodes/{node_id}',
    tags: ['Metadata taxonomies'],
    summary: 'Get metadata taxonomy node by ID',
    description: 'Retrieves a metadata taxonomy node by its identifier.',
    successDescription: 'Returns the metadata taxonomy node that matches the identifier.',
  })
  .input(z.object({ namespace: z.string(), taxonomy_key: z.string(), node_id: z.string() }))
  .output(MetadataTaxonomyNodeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMetadataTaxonomiesNamespaceTaxonomyKeyNodesNodeId = os
  .route({
    method: 'DELETE',
    path: '/metadata_taxonomies/{namespace}/{taxonomy_key}/nodes/{node_id}',
    tags: ['Metadata taxonomies'],
    summary: 'Remove metadata taxonomy node',
    description:
      'Delete a metadata taxonomy node.\nThis deletion is permanent and cannot be reverted.\nOnly metadata taxonomy nodes without any children can be deleted.',
    successStatus: 204,
    successDescription:
      'Returns an empty response when the metadata taxonomy node is successfully deleted.',
  })
  .input(z.object({ namespace: z.string(), taxonomy_key: z.string(), node_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchMetadataTaxonomiesNamespaceTaxonomyKeyNodesNodeId = os
  .route({
    method: 'PATCH',
    path: '/metadata_taxonomies/{namespace}/{taxonomy_key}/nodes/{node_id}',
    tags: ['Metadata taxonomies'],
    summary: 'Update metadata taxonomy node',
    description: 'Updates an existing metadata taxonomy node.',
    successDescription: 'The schema representing the updated taxonomy node.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
