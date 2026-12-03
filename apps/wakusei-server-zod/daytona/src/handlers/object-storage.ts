import { os } from '@orpc/server'
import { StorageAccessDtoSchema } from '../components'

export const getObjectStoragePushAccess = os
  .route({
    method: 'GET',
    path: '/object-storage/push-access',
    tags: ['object-storage'],
    summary: 'Get temporary storage access for pushing objects',
    successDescription: 'Temporary storage access has been generated',
  })
  .output(StorageAccessDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
