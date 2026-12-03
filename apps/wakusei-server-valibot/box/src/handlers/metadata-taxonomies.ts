import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      namespace: v.string(),
      marker: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.maxValue(1000n),
        ),
      ),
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
  .input(v.object({ namespace: v.string(), taxonomy_key: v.string() }))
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
  .input(v.object({ namespace: v.string(), taxonomy_key: v.string() }))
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
  .input(v.object({ namespace: v.string(), taxonomy_key: v.string() }))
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
    v.object({
      namespace: v.string(),
      taxonomy_key: v.string(),
      level_index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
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
  .input(v.object({ namespace: v.string(), taxonomy_key: v.string() }))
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
    v.object({
      namespace: v.string(),
      taxonomy_key: v.string(),
      level: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ),
        ),
      ),
      parent: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      ancestor: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      query: v.optional(v.string()),
      'include-total-result-count': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      marker: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.maxValue(1000n),
        ),
      ),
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
  .input(v.object({ namespace: v.string(), taxonomy_key: v.string(), node_id: v.string() }))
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
  .input(v.object({ namespace: v.string(), taxonomy_key: v.string(), node_id: v.string() }))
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
