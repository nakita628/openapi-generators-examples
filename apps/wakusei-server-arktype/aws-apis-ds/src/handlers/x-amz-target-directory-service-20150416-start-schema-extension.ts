import { os } from '@orpc/server'
import { StartSchemaExtensionRequestSchema, StartSchemaExtensionResultSchema } from '../components'

export const postXAmzTargetDirectoryService20150416StartSchemaExtension = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DirectoryService_20150416.StartSchemaExtension',
    description: 'Applies a schema extension to a Microsoft AD directory.',
    successDescription: 'Success',
  })
  .input(StartSchemaExtensionRequestSchema)
  .output(StartSchemaExtensionResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
