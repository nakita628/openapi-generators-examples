import { oc } from '@orpc/contract'
import { type } from 'arktype'

export const contract = {
  getDataV1Availability: oc
    .route({
      method: 'GET',
      path: '/data/v1/availability/',
      summary: 'Find all available data for some entities',
    })
    .input(type({ entity_id: type('string'), 'app_token?': type('string') })),
  getDataV1ConstraintVariable: oc
    .route({
      method: 'GET',
      path: '/data/v1/constraint/{variable}',
      summary: 'Get constraint permutations for entities',
    })
    .input(
      type({
        variable: type('string'),
        entity_id: type('string'),
        constraint: type('string'),
        'app_token?': type('string'),
      }),
    ),
  getDataV1MapNew: oc
    .route({ method: 'GET', path: '/data/v1/map/new', summary: 'Create a map' })
    .input(
      type({
        variable: type('string'),
        entity_id: type('string'),
        'constraint?': type('string'),
        'app_token?': type('string'),
      }),
    ),
  getDataV1Values: oc
    .route({ method: 'GET', path: '/data/v1/values', summary: 'Get values for variables' })
    .input(
      type({
        variable: type('string'),
        'entity_id?': type('string'),
        'forecast?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'describe?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'format?': type("'google'"),
        'app_token?': type('string'),
      }),
    ),
  getEntityV1: oc
    .route({ method: 'GET', path: '/entity/v1', summary: 'Get Entities' })
    .input(
      type({
        'entity_id?': type('string'),
        'entity_name?': type('string'),
        'entity_type?': type('string'),
        'app_token?': type('string'),
      }),
    ),
  getEntityV1Relation: oc
    .route({
      method: 'GET',
      path: '/entity/v1/{relation}',
      summary: 'Find the relatives of an entity',
    })
    .input(
      type({
        relation: type("'parent' | 'child' | 'sibling' | 'peer'"),
        entity_id: type('string'),
        'variable_id?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'app_token?': type('string'),
      }),
    ),
  getSearchV1Dataset: oc
    .route({ method: 'GET', path: '/search/v1/dataset', summary: 'Get datasets' })
    .input(
      type({
        'entity_id?': type('string'),
        'dataset_id?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'app_token?': type('string'),
      }),
    ),
  getSearchV1Question: oc
    .route({ method: 'GET', path: '/search/v1/question', summary: 'Get questions' })
    .input(
      type({
        query: type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'app_token?': type('string'),
      }),
    ),
  getSuggestV1Type: oc
    .route({ method: 'GET', path: '/suggest/v1/{type}', summary: 'Get suggestions' })
    .input(
      type({
        type: type("'entity' | 'category' | 'publisher' | 'dataset' | 'question'"),
        query: type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'variable_id?': type('string'),
        'app_token?': type('string'),
      }),
    ),
}
