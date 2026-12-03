import { oc } from '@orpc/contract'
import { type } from 'arktype'
import { GroundhogSchema, PredictionSchema } from './components'

export const contract = {
  getApiV1: oc
    .route({
      method: 'GET',
      path: '/api/v1',
      tags: ['info'],
      summary: 'Root',
      description: 'Returns a welcome message.',
    })
    .output(
      type({
        '_links?': type({
          'groundhog?': type({ href: 'string' }),
          'groundhogs?': type({ href: 'string' }),
          'predictions?': type({ href: 'string' }),
          'self?': type({ href: 'string' }),
          'spec?': type({ href: 'string' }),
        }),
        message: 'string',
      }),
    ),
  getApiV1Groundhogs: oc
    .route({
      method: 'GET',
      path: '/api/v1/groundhogs',
      tags: ['groundhogs'],
      summary: 'Get all groundhogs',
      description: 'Returns all prognosticating animals with their known predictions.',
    })
    .input(
      type({ 'country?': type('string'), 'isGroundhog?': type("'1' | '0' | 'true' | 'false'") }),
    )
    .output(type({ 'groundhogs?': type(GroundhogSchema).array() })),
  getApiV1GroundhogsSlug: oc
    .route({
      method: 'GET',
      path: '/api/v1/groundhogs/{slug}',
      tags: ['groundhogs'],
      summary: 'Get a groundhog by slug',
      description: 'Returns a prognosticating animal and its known predictions.',
    })
    .input(type({ slug: type('string') }))
    .output(type({ 'groundhog?': GroundhogSchema })),
  getApiV1Predictions: oc
    .route({
      method: 'GET',
      path: '/api/v1/predictions',
      tags: ['predictions'],
      summary: 'Get predictions for a given year',
      description: 'Get all predictions for a given year.',
    })
    .input(
      type({
        'year?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1886'),
      }),
    )
    .output(type({ 'predictions?': type(PredictionSchema).array() })),
  getApiV1Spec: oc.route({
    method: 'GET',
    path: '/api/v1/spec',
    tags: ['info'],
    summary: 'Get JSON schema',
    description: 'Gets the schema for the JSON API as a yaml file.',
  }),
}
