import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      job_id: z.string(),
      marker: z.string().exactOptional(),
      limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
    }),
  )
  .output(ShuttleMappingErrorsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
