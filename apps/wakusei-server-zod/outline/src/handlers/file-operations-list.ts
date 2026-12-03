import { os } from '@orpc/server'
import * as z from 'zod'
import { FileOperationSchema, PaginationSchema, SortingSchema } from '../components'

export const postFileOperationsList = os
  .route({
    method: 'POST',
    path: '/fileOperations.list',
    tags: ['FileOperations'],
    summary: 'List all file operations',
    description:
      'List all file operations for the current workspace, filtered by type (import or export).',
  })
  .input(
    z.intersection(
      z.intersection(PaginationSchema, SortingSchema),
      z.object({
        type: z
          .enum(['export', 'import'])
          .meta({ description: 'The type of fileOperation', examples: ['export'] }),
      }),
    ),
  )
  .output(
    z.object({
      data: z.array(FileOperationSchema).exactOptional(),
      pagination: PaginationSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
