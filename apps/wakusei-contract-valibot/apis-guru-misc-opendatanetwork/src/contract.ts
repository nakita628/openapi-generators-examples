import { oc } from '@orpc/contract'
import * as v from 'valibot'

export const contract = {
  getDataV1Availability: oc
    .route({
      method: 'GET',
      path: '/data/v1/availability/',
      summary: 'Find all available data for some entities',
    })
    .input(v.object({ entity_id: v.string(), app_token: v.optional(v.string()) })),
  getDataV1ConstraintVariable: oc
    .route({
      method: 'GET',
      path: '/data/v1/constraint/{variable}',
      summary: 'Get constraint permutations for entities',
    })
    .input(
      v.object({
        variable: v.string(),
        entity_id: v.string(),
        constraint: v.string(),
        app_token: v.optional(v.string()),
      }),
    ),
  getDataV1MapNew: oc
    .route({ method: 'GET', path: '/data/v1/map/new', summary: 'Create a map' })
    .input(
      v.object({
        variable: v.string(),
        entity_id: v.string(),
        constraint: v.optional(v.string()),
        app_token: v.optional(v.string()),
      }),
    ),
  getDataV1Values: oc
    .route({ method: 'GET', path: '/data/v1/values', summary: 'Get values for variables' })
    .input(
      v.object({
        variable: v.string(),
        entity_id: v.optional(v.string()),
        forecast: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        describe: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        format: v.optional(v.literal('google')),
        app_token: v.optional(v.string()),
      }),
    ),
  getEntityV1: oc
    .route({ method: 'GET', path: '/entity/v1', summary: 'Get Entities' })
    .input(
      v.object({
        entity_id: v.optional(v.string()),
        entity_name: v.optional(v.string()),
        entity_type: v.optional(v.string()),
        app_token: v.optional(v.string()),
      }),
    ),
  getEntityV1Relation: oc
    .route({
      method: 'GET',
      path: '/entity/v1/{relation}',
      summary: 'Find the relatives of an entity',
    })
    .input(
      v.object({
        relation: v.picklist(['parent', 'child', 'sibling', 'peer']),
        entity_id: v.string(),
        variable_id: v.optional(v.string()),
        limit: v.optional(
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
        app_token: v.optional(v.string()),
      }),
    ),
  getSearchV1Dataset: oc
    .route({ method: 'GET', path: '/search/v1/dataset', summary: 'Get datasets' })
    .input(
      v.object({
        entity_id: v.optional(v.string()),
        dataset_id: v.optional(v.string()),
        limit: v.optional(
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
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        app_token: v.optional(v.string()),
      }),
    ),
  getSearchV1Question: oc
    .route({ method: 'GET', path: '/search/v1/question', summary: 'Get questions' })
    .input(
      v.object({
        query: v.string(),
        limit: v.optional(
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
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        app_token: v.optional(v.string()),
      }),
    ),
  getSuggestV1Type: oc
    .route({ method: 'GET', path: '/suggest/v1/{type}', summary: 'Get suggestions' })
    .input(
      v.object({
        type: v.picklist(['entity', 'category', 'publisher', 'dataset', 'question']),
        query: v.string(),
        limit: v.optional(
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
              '5',
            ),
            v.metadata({ default: 5 }),
          ),
        ),
        variable_id: v.optional(v.string()),
        app_token: v.optional(v.string()),
      }),
    ),
}
