import { os } from '@orpc/server'
import { type } from 'arktype'
import { OrgClassificationSchema, PersonIncludeSchema, PersonListSchema } from '../components'

export const getPeople = os
  .route({
    method: 'GET',
    path: '/people',
    tags: ['people'],
    summary: 'People Search',
    description:
      'Get list of people matching selected criteria.\n\nMust provide either **jurisdiction**, **name**, or one or more **id** parameters.',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      'jurisdiction?': type('string').describe('Filter by jurisdiction name or id.'),
      'name?': type('string').describe('Filter by name, case-insensitive match.'),
      'id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]')
        .describe('Filter by id, can be specified multiple times for multiple people.'),
      'org_classification?': OrgClassificationSchema.describe('Filter by current role.'),
      'district?': type('string').describe('Filter by district name.'),
      'include?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(PersonIncludeSchema).array(),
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
  .output(PersonListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
