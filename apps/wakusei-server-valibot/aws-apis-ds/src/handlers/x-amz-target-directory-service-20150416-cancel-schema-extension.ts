import { os } from '@orpc/server'
import {
  CancelSchemaExtensionRequestSchema,
  CancelSchemaExtensionResultSchema,
} from '../components'

export const postXAmzTargetDirectoryService20150416CancelSchemaExtension = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DirectoryService_20150416.CancelSchemaExtension',
    description:
      'Cancels an in-progress schema extension to a Microsoft AD directory. Once a schema extension has started replicating to all domain controllers, the task can no longer be canceled. A schema extension can be canceled during any of the following states; <code>Initializing</code>, <code>CreatingSnapshot</code>, and <code>UpdatingSchema</code>.',
    successDescription: 'Success',
  })
  .input(CancelSchemaExtensionRequestSchema)
  .output(CancelSchemaExtensionResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
