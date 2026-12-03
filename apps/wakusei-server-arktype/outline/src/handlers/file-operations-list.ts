import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type(type(PaginationSchema).and(SortingSchema)).and(
      type({ type: type("'export' | 'import'").describe('The type of fileOperation') }),
    ),
  )
  .output(type({ 'data?': type(FileOperationSchema).array(), 'pagination?': PaginationSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
