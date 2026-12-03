import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.intersect([
      PaginationSchema,
      SortingSchema,
      v.object({
        type: v.pipe(
          v.picklist(['export', 'import']),
          v.description('The type of fileOperation'),
          v.metadata({ examples: ['export'] }),
        ),
      }),
    ]),
  )
  .output(v.partial(v.object({ data: v.array(FileOperationSchema), pagination: PaginationSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
