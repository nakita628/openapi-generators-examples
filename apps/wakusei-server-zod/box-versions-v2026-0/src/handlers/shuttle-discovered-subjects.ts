import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      job_id: z.string(),
      marker: z.string().exactOptional(),
      limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
    }),
  )
  .output(ShuttleDiscoveredSubjectsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
