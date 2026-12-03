import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  IndicesReloadSearchAnalyzersReloadResultSchema,
  SynonymsGetSynonymsSetsSynonymsSetItemSchema,
  SynonymsTypesSynonymRuleReadSchema,
  SynonymsTypesSynonymRuleSchema,
  SynonymsTypesSynonymStringSchema,
  SynonymsTypesSynonymsUpdateResultSchema,
  TypesAcknowledgedResponseBaseSchema,
  TypesIdSchema,
  TypesResultSchema,
} from '../components'

export const getSynonymsId = os
  .route({
    method: 'GET',
    path: '/_synonyms/{id}',
    tags: ['synonyms'],
    summary: 'Get a synonym set',
    description:
      '\n\n## Required authorization\n\n* Cluster privileges: `manage_search_synonyms`\n',
  })
  .input(
    v.object({
      id: TypesIdSchema,
      from: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
      search_after: v.optional(v.string()),
    }),
  )
  .output(
    v.object({
      count: v.pipe(
        v.number(),
        v.description('The total number of synonyms rules that the synonyms set contains.'),
      ),
      synonyms_set: v.pipe(
        v.array(SynonymsTypesSynonymRuleReadSchema),
        v.description('Synonym rule details.'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSynonymsId = os
  .route({
    method: 'PUT',
    path: '/_synonyms/{id}',
    tags: ['synonyms'],
    summary: 'Create or update a synonym set',
    description:
      'Synonym sets are limited to a maximum of 100,000 synonym rules per set by default.\nThis limit is configurable using the `synonyms.max_synonym_rules` cluster setting.\n\nWhen an existing synonyms set is updated, the search analyzers that use the synonyms set are reloaded automatically for all indices.\nThis is equivalent to invoking the reload search analyzers API for all indices that use the synonyms set.\n\nFor practical examples of how to create or update a synonyms set, refer to the External documentation.\n\n## Required authorization\n\n* Cluster privileges: `manage_search_synonyms`\n',
  })
  .input(
    v.object({
      id: TypesIdSchema,
      refresh: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      append: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      synonyms_set: v.pipe(
        v.union([SynonymsTypesSynonymRuleSchema, v.array(SynonymsTypesSynonymRuleSchema)]),
        v.description('The synonym rules definitions for the synonyms set.'),
      ),
    }),
  )
  .output(
    v.object({
      result: v.pipe(TypesResultSchema, v.description('The update operation result.')),
      reload_analyzers_details: v.optional(
        v.pipe(
          IndicesReloadSearchAnalyzersReloadResultSchema,
          v.description(
            'Updating a synonyms set can reload the associated analyzers in case refresh is set to true.\nThis information is the analyzers reloading result.',
          ),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSynonymsId = os
  .route({
    method: 'DELETE',
    path: '/_synonyms/{id}',
    tags: ['synonyms'],
    summary: 'Delete a synonym set',
    description:
      "You can only delete a synonyms set that is not in use by any index analyzer.\n\nSynonyms sets can be used in synonym graph token filters and synonym token filters.\nThese synonym filters can be used as part of search analyzers.\n\nAnalyzers need to be loaded when an index is restored (such as when a node starts, or the index becomes open).\nEven if the analyzer is not used on any field mapping, it still needs to be loaded on the index recovery phase.\n\nIf any analyzers cannot be loaded, the index becomes unavailable and the cluster status becomes red or yellow as index shards are not available.\nTo prevent that, synonyms sets that are used in analyzers can't be deleted.\nA delete request in this case will return a 400 response code.\n\nTo remove a synonyms set, you must first remove all indices that contain analyzers using it.\nYou can migrate an index by creating a new index that does not contain the token filter with the synonyms set, and use the reindex API in order to copy over the index data.\nOnce finished, you can delete the index.\nWhen the synonyms set is not used in analyzers, you will be able to delete it.\n\n## Required authorization\n\n* Cluster privileges: `manage_search_synonyms`\n",
  })
  .input(v.object({ id: TypesIdSchema }))
  .output(TypesAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSynonymsSetIdRuleId = os
  .route({
    method: 'GET',
    path: '/_synonyms/{set_id}/{rule_id}',
    tags: ['synonyms'],
    summary: 'Get a synonym rule',
    description:
      'Get a synonym rule from a synonym set.\n\n## Required authorization\n\n* Cluster privileges: `manage_search_synonyms`\n',
  })
  .input(v.object({ set_id: TypesIdSchema, rule_id: TypesIdSchema }))
  .output(SynonymsTypesSynonymRuleReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSynonymsSetIdRuleId = os
  .route({
    method: 'PUT',
    path: '/_synonyms/{set_id}/{rule_id}',
    tags: ['synonyms'],
    summary: 'Create or update a synonym rule',
    description:
      'Create or update a synonym rule in a synonym set.\n\nIf any of the synonym rules included is invalid, the API returns an error.\n\nWhen you update a synonym rule, all analyzers using the synonyms set will be reloaded automatically to reflect the new rule.\n\n## Required authorization\n\n* Cluster privileges: `manage_search_synonyms`\n',
  })
  .input(
    v.object({
      set_id: TypesIdSchema,
      rule_id: TypesIdSchema,
      refresh: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      synonyms: v.pipe(
        SynonymsTypesSynonymStringSchema,
        v.description('The synonym rule information definition, which must be in Solr format.'),
        v.metadata({
          externalDocs: {
            url: 'https://www.elastic.co/docs/reference/text-analysis/analysis-synonym-graph-tokenfilter#analysis-synonym-graph-define-synonyms',
          },
        }),
      ),
    }),
  )
  .output(SynonymsTypesSynonymsUpdateResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSynonymsSetIdRuleId = os
  .route({
    method: 'DELETE',
    path: '/_synonyms/{set_id}/{rule_id}',
    tags: ['synonyms'],
    summary: 'Delete a synonym rule',
    description:
      'Delete a synonym rule from a synonym set.\n\n## Required authorization\n\n* Cluster privileges: `manage_search_synonyms`\n',
  })
  .input(
    v.object({
      set_id: TypesIdSchema,
      rule_id: TypesIdSchema,
      refresh: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
    }),
  )
  .output(SynonymsTypesSynonymsUpdateResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSynonyms = os
  .route({
    method: 'GET',
    path: '/_synonyms',
    tags: ['synonyms'],
    summary: 'Get all synonym sets',
    description:
      'Get a summary of all defined synonym sets.\n\n## Required authorization\n\n* Cluster privileges: `manage_search_synonyms`\n',
  })
  .input(
    v.object({
      from: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
    }),
  )
  .output(
    v.object({
      count: v.pipe(v.number(), v.description('The total number of synonyms sets defined.')),
      results: v.pipe(
        v.array(SynonymsGetSynonymsSetsSynonymsSetItemSchema),
        v.description(
          'The identifier and total number of defined synonym rules for each synonyms set.',
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
