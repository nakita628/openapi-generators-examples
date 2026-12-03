import { os } from '@orpc/server'
import {
  UpdateNumberOfDomainControllersRequestSchema,
  UpdateNumberOfDomainControllersResultSchema,
} from '../components'

export const postXAmzTargetDirectoryService20150416UpdateNumberOfDomainControllers = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DirectoryService_20150416.UpdateNumberOfDomainControllers',
    description:
      'Adds or removes domain controllers to or from the directory. Based on the difference between current value and new value (provided through this API call), domain controllers will be added or removed. It may take up to 45 minutes for any new domain controllers to become fully active once the requested number of domain controllers is updated. During this time, you cannot make another update request.',
    successDescription: 'Success',
  })
  .input(UpdateNumberOfDomainControllersRequestSchema)
  .output(UpdateNumberOfDomainControllersResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
