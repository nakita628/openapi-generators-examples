import { os } from '@orpc/server'
import {
  DeleteTestGridProjectRequestSchema,
  DeleteTestGridProjectResultSchema,
} from '../components'

export const postXAmzTargetDeviceFarm20150623DeleteTestGridProject = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DeviceFarm_20150623.DeleteTestGridProject',
    description:
      '<p> Deletes a Selenium testing project and all content generated under it. </p> <important> <p>You cannot undo this operation.</p> </important> <note> <p>You cannot delete a project if it has active sessions.</p> </note>',
    successDescription: 'Success',
  })
  .input(DeleteTestGridProjectRequestSchema)
  .output(DeleteTestGridProjectResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
