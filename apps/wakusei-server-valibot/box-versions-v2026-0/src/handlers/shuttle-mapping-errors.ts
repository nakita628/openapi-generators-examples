import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      job_id: v.string(),
      marker: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.maxValue(1000n),
        ),
      ),
    }),
  )
  .output(ShuttleMappingErrorsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
