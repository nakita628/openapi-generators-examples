import { oc } from '@orpc/contract'
import * as z from 'zod'

export const contract = {
  getDataV1Availability: oc
    .route({
      method: 'GET',
      path: '/data/v1/availability/',
      summary: 'Find all available data for some entities',
    })
    .input(z.object({ entity_id: z.string(), app_token: z.string().exactOptional() })),
  getDataV1ConstraintVariable: oc
    .route({
      method: 'GET',
      path: '/data/v1/constraint/{variable}',
      summary: 'Get constraint permutations for entities',
    })
    .input(
      z.object({
        variable: z.string(),
        entity_id: z.string(),
        constraint: z.string(),
        app_token: z.string().exactOptional(),
      }),
    ),
  getDataV1MapNew: oc
    .route({ method: 'GET', path: '/data/v1/map/new', summary: 'Create a map' })
    .input(
      z.object({
        variable: z.string(),
        entity_id: z.string(),
        constraint: z.string().exactOptional(),
        app_token: z.string().exactOptional(),
      }),
    ),
  getDataV1Values: oc
    .route({ method: 'GET', path: '/data/v1/values', summary: 'Get values for variables' })
    .input(
      z.object({
        variable: z.string(),
        entity_id: z.string().exactOptional(),
        forecast: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        describe: z.stringbool().exactOptional(),
        format: z.literal('google').exactOptional(),
        app_token: z.string().exactOptional(),
      }),
    ),
  getEntityV1: oc
    .route({ method: 'GET', path: '/entity/v1', summary: 'Get Entities' })
    .input(
      z.object({
        entity_id: z.string().exactOptional(),
        entity_name: z.string().exactOptional(),
        entity_type: z.string().exactOptional(),
        app_token: z.string().exactOptional(),
      }),
    ),
  getEntityV1Relation: oc
    .route({
      method: 'GET',
      path: '/entity/v1/{relation}',
      summary: 'Find the relatives of an entity',
    })
    .input(
      z.object({
        relation: z.enum(['parent', 'child', 'sibling', 'peer']),
        entity_id: z.string(),
        variable_id: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(10)
          .exactOptional(),
        app_token: z.string().exactOptional(),
      }),
    ),
  getSearchV1Dataset: oc
    .route({ method: 'GET', path: '/search/v1/dataset', summary: 'Get datasets' })
    .input(
      z.object({
        entity_id: z.string().exactOptional(),
        dataset_id: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(10)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        app_token: z.string().exactOptional(),
      }),
    ),
  getSearchV1Question: oc
    .route({ method: 'GET', path: '/search/v1/question', summary: 'Get questions' })
    .input(
      z.object({
        query: z.string(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(10)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        app_token: z.string().exactOptional(),
      }),
    ),
  getSuggestV1Type: oc
    .route({ method: 'GET', path: '/suggest/v1/{type}', summary: 'Get suggestions' })
    .input(
      z.object({
        type: z.enum(['entity', 'category', 'publisher', 'dataset', 'question']),
        query: z.string(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(5)
          .exactOptional(),
        variable_id: z.string().exactOptional(),
        app_token: z.string().exactOptional(),
      }),
    ),
}
