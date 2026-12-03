import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  JurisdictionClassificationSchema,
  JurisdictionIncludeSchema,
  JurisdictionListSchema,
  JurisdictionSchema,
} from '../components'

export const getJurisdictions = os
  .route({
    method: 'GET',
    path: '/jurisdictions',
    tags: ['jurisdictions'],
    summary: 'Jurisdiction List',
    description: 'Get list of supported Jurisdictions, a Jurisdiction is a state or municipality.',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      'classification?': JurisdictionClassificationSchema.describe(
        'Filter returned jurisdictions by type.',
      ),
      'include?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(JurisdictionIncludeSchema).array(),
        )
        .describe('Additional information to include in response.'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'apikey?': type('string'),
    }),
  )
  .output(JurisdictionListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getJurisdictionsJurisdictionId = os
  .route({
    method: 'GET',
    path: '/jurisdictions/{jurisdiction_id}',
    tags: ['jurisdictions'],
    summary: 'Jurisdiction Detail',
    description: 'Get details on a single Jurisdiction (e.g. state or municipality).',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      jurisdiction_id: type('string'),
      'include?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(JurisdictionIncludeSchema).array(),
        )
        .describe('Additional includes for the Jurisdiction response.'),
      'apikey?': type('string'),
    }),
  )
  .output(JurisdictionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
