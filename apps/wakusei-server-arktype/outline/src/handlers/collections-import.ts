import { os } from '@orpc/server'
import { type } from 'arktype'
import { FileOperationSchema, PermissionSchema } from '../components'

export const postCollectionsImport = os
  .route({
    method: 'POST',
    path: '/collections.import',
    tags: ['Collections'],
    summary: 'Import documents into a new collection',
    description:
      'Import a file that was previously uploaded through `attachments.create` and create a new collection from its contents. The endpoint returns a `FileOperation` that can be queried to track the progress of the import.',
  })
  .input(
    type({
      attachmentId: type('string.uuid').describe(
        'Identifier for the attachment that contains the file to import.',
      ),
      'format?': type("'outline-markdown' | 'json'").describe(
        'The format of the file being imported.',
      ),
      'permission?': PermissionSchema,
    }),
  )
  .output(type({ 'data?': type({ 'fileOperation?': FileOperationSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
