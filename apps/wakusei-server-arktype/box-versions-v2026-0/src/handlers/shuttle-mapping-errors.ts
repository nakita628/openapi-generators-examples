import { os } from '@orpc/server'
import { type } from 'arktype'
import { ShuttleMappingErrorsSchema } from '../components'

export const getShuttleMappingErrors = os
  .route({
    method: 'GET',
    path: '/shuttle_mapping_errors',
    tags: ['Shuttle'],
    summary: 'List shuttle mapping errors',
    description:
      'Returns a paginated list of mapping errors for a shuttle job. Only the latest\nrecord for each error is returned. The revision field identifies the mapping\nrevision in which that error was generated.',
    successDescription: 'Returns a paginated list of shuttle mapping errors.',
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
  .output(ShuttleMappingErrorsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
