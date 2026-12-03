import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'key?': type('string')
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe(
          'The taxonomy key. If it is not provided in the request body, it will be \ngenerated from the `displayName`. The `displayName` would be converted \nto lower case, and all spaces and non-alphanumeric characters replaced \nwith underscores.',
        ),
      displayName: type('string')
        .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
        .describe('The display name of the taxonomy.'),
      namespace: type('string')
        .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
        .describe('The namespace of the metadata taxonomy to create.'),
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
    type({
      namespace: type('string'),
      'marker?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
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
  .input(type({ namespace: type('string'), taxonomy_key: type('string') }))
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
  .input(type({ namespace: type('string'), taxonomy_key: type('string') }))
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
    type({
      namespace: type('string'),
      taxonomy_key: type('string'),
      displayName: type('string')
        .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
        .describe('The display name of the taxonomy.'),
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
  .input(type({ namespace: type('string'), taxonomy_key: type('string') }))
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
    type({
      namespace: type('string'),
      taxonomy_key: type('string'),
      level_index: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      displayName: type('string').describe('The display name of the taxonomy level.'),
      'description?': type('string').describe('The description of the taxonomy level.'),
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
    type({
      namespace: type('string'),
      taxonomy_key: type('string'),
      displayName: type('string').describe('The display name of the taxonomy level.'),
      'description?': type('string').describe('The description of the taxonomy level.'),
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
  .input(type({ namespace: type('string'), taxonomy_key: type('string') }))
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
    type({
      namespace: type('string'),
      taxonomy_key: type('string'),
      'level?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ).array(),
      ),
      'parent?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'ancestor?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'query?': type('string'),
      'include-total-result-count?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'marker?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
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
    type({
      namespace: type('string'),
      taxonomy_key: type('string'),
      displayName: type('string').describe('The display name of the taxonomy node.'),
      level: type('number.integer').describe('The level of the taxonomy node.'),
      'parentId?': type('string').describe(
        'The identifier of the parent taxonomy node. \nOmit this field for root-level nodes.',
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
  .input(type({ namespace: type('string'), taxonomy_key: type('string'), node_id: type('string') }))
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
  .input(type({ namespace: type('string'), taxonomy_key: type('string'), node_id: type('string') }))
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
    type({
      namespace: type('string'),
      taxonomy_key: type('string'),
      node_id: type('string'),
      'displayName?': type('string').describe('The display name of the taxonomy node.'),
    }),
  )
  .output(MetadataTaxonomyNodeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
