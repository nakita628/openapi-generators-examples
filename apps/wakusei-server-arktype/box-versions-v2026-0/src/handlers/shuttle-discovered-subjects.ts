import { os } from '@orpc/server'
import { type } from 'arktype'
import { ShuttleDiscoveredSubjectsSchema } from '../components'

export const getShuttleDiscoveredSubjects = os
  .route({
    method: 'GET',
    path: '/shuttle_discovered_subjects',
    tags: ['Shuttle'],
    summary: 'List shuttle discovered subjects',
    description:
      'Returns a paginated list of subjects discovered on the source system for\nthe shuttle job identified by `job_id`.',
    successDescription: 'Returns a paginated list of discovered subjects.',
  })
  .input(
    type({
      job_id: type('string'),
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
  .output(ShuttleDiscoveredSubjectsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
