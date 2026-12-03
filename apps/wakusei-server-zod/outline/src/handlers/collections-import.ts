import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      attachmentId: z
        .uuid()
        .meta({ description: 'Identifier for the attachment that contains the file to import.' }),
      format: z
        .enum(['outline-markdown', 'json'])
        .default('outline-markdown')
        .meta({ description: 'The format of the file being imported.' })
        .exactOptional(),
      permission: PermissionSchema.exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z.object({ fileOperation: FileOperationSchema.exactOptional() }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
