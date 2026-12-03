import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .output(ShuttleDiscoveredSubjectsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
