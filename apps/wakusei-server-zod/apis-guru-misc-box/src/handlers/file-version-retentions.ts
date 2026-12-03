import { os } from '@orpc/server'
import * as z from 'zod'
import { FileVersionRetentionSchema, FileVersionRetentionsSchema } from '../components'

export const getFileVersionRetentions = os
  .route({
    method: 'GET',
    path: '/file_version_retentions',
    tags: ['File version retentions'],
    summary: 'List file version retentions',
    description: 'Retrieves all file version retentions for the given enterprise.',
    successDescription: 'Returns a list of all file version retentions for the enterprise.',
  })
  .input(
    z.object({
      file_id: z.string().exactOptional(),
      file_version_id: z.string().exactOptional(),
      policy_id: z.string().exactOptional(),
      disposition_action: z.enum(['permanently_delete', 'remove_retention']).exactOptional(),
      disposition_before: z.string().exactOptional(),
      disposition_after: z.string().exactOptional(),
      limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
      marker: z.string().exactOptional(),
    }),
  )
  .output(FileVersionRetentionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFileVersionRetentionsFileVersionRetentionId = os
  .route({
    method: 'GET',
    path: '/file_version_retentions/{file_version_retention_id}',
    tags: ['File version retentions'],
    summary: 'Get retention on file',
    description: 'Returns information about a file version retention.',
    successDescription: 'Returns a file version retention object.',
  })
  .input(z.object({ file_version_retention_id: z.string() }))
  .output(FileVersionRetentionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
