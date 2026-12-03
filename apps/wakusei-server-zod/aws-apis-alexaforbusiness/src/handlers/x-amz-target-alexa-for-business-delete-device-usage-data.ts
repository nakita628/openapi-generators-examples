import { os } from '@orpc/server'
import {
  DeleteDeviceUsageDataRequestSchema,
  DeleteDeviceUsageDataResponseSchema,
} from '../components'

export const postXAmzTargetAlexaForBusinessDeleteDeviceUsageData = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AlexaForBusiness.DeleteDeviceUsageData',
    description:
      "When this action is called for a specified shared device, it allows authorized users to delete the device's entire previous history of voice input data and associated response data. This action can be called once every 24 hours for a specific shared device.",
    successDescription: 'Success',
  })
  .input(DeleteDeviceUsageDataRequestSchema)
  .output(DeleteDeviceUsageDataResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
