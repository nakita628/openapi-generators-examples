import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  BusinessItemResourceCollectionSchema,
  BusinessItemResourceSchema,
  GovernmentOrganisationResourceCollectionSchema,
  HouseSchema,
  ParliamentaryProcessSchema,
  SeriesMembershipResourceCollectionSchema,
  SeriesMembershipTypeSchema,
  TreatyResourceCollectionSchema,
  TreatyResourceSchema,
} from '../components'

export const getApiBusinessItemId = os
  .route({
    method: 'GET',
    path: '/api/BusinessItem/{id}',
    tags: ['BusinessItem'],
    summary: 'Returns business item by ID.',
    successDescription: 'The requested business item',
  })
  .input(type({ id: type('string | null').describe('Business item with the ID specified') }))
  .output(BusinessItemResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiGovernmentOrganisation = os
  .route({
    method: 'GET',
    path: '/api/GovernmentOrganisation',
    tags: ['GovernmentOrganisation'],
    summary: 'Returns all government organisations.',
    successDescription: 'Success',
  })
  .output(GovernmentOrganisationResourceCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiSeriesMembership = os
  .route({
    method: 'GET',
    path: '/api/SeriesMembership',
    tags: ['SeriesMembership'],
    summary: 'Returns all series memberships.',
    successDescription: 'Success',
  })
  .output(SeriesMembershipResourceCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTreaty = os
  .route({
    method: 'GET',
    path: '/api/Treaty',
    tags: ['Treaty'],
    summary: 'Returns a list of treaties.',
    successDescription: 'A list of treaties',
  })
  .input(
    type({
      'SearchText?': type('string | null').describe(
        'Treaties which contains the search text specified',
      ),
      'GovernmentOrganisationId?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to(
              'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
            ),
        )
          .or('null')
          .describe('Treaties with the government organisation id specified'),
      ),
      'Series?': SeriesMembershipTypeSchema,
      'ParliamentaryProcess?': ParliamentaryProcessSchema,
      'DebateScheduled?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe('Treaties which contain a scheduled debate'),
      ),
      'MotionToNotRatify?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe('Treaties which contain a motion to not ratify'),
      ),
      'RecommendedNotRatify?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe('Treaties which are recommended to not ratify'),
      ),
      'House?': HouseSchema,
      'Skip?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 2147483647',
        )
        .describe('The number of records to skip from the first, default is 0'),
      'Take?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 2147483647',
        )
        .describe('The number of records to return, default is 20'),
    }),
  )
  .output(TreatyResourceCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTreatyId = os
  .route({
    method: 'GET',
    path: '/api/Treaty/{id}',
    tags: ['Treaty'],
    summary: 'Returns a treaty by ID.',
    successDescription: 'Details of the requested treaty',
  })
  .input(type({ id: type('string | null').describe('Treaty with ID specified') }))
  .output(TreatyResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTreatyIdBusinessItems = os
  .route({
    method: 'GET',
    path: '/api/Treaty/{id}/BusinessItems',
    tags: ['Treaty'],
    summary: 'Returns business items belonging to the treaty with ID.',
    successDescription: 'The business items for the requested treaty',
  })
  .input(
    type({
      id: type('string | null').describe(
        'Business items belonging to treaty with the ID specified',
      ),
    }),
  )
  .output(BusinessItemResourceCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
