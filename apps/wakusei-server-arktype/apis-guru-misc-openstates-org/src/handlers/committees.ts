import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CommitteeClassificationSchema,
  CommitteeIncludeSchema,
  CommitteeListSchema,
  CommitteeSchema,
  OrgClassificationSchema,
} from '../components'

export const getCommittees = os
  .route({
    method: 'GET',
    path: '/committees',
    tags: ['committees'],
    summary: 'Committee List',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      'jurisdiction?': type('string').describe('Filter by jurisdiction name or ID.'),
      'classification?': CommitteeClassificationSchema,
      'parent?': type('string').describe('ocd-organization ID of parent committee.'),
      'chamber?': OrgClassificationSchema.describe(
        'Chamber of committee, generally upper or lower.',
      ),
      'include?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(CommitteeIncludeSchema).array(),
        )
        .describe('Additional includes for the Committee response.'),
      'apikey?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(CommitteeListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCommitteesCommitteeId = os
  .route({
    method: 'GET',
    path: '/committees/{committee_id}',
    tags: ['committees'],
    summary: 'Committee Detail',
    description: 'Get details on a single committee by ID.',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      committee_id: type('string'),
      'include?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(CommitteeIncludeSchema).array(),
        )
        .describe('Additional includes for the Committee response.'),
      'apikey?': type('string'),
    }),
  )
  .output(CommitteeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
