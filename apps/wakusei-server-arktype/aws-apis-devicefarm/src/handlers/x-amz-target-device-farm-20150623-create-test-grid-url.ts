import { os } from '@orpc/server'
import { CreateTestGridUrlRequestSchema, CreateTestGridUrlResultSchema } from '../components'

export const postXAmzTargetDeviceFarm20150623CreateTestGridUrl = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DeviceFarm_20150623.CreateTestGridUrl',
    description:
      'Creates a signed, short-term URL that can be passed to a Selenium <code>RemoteWebDriver</code> constructor.',
    successDescription: 'Success',
  })
  .input(CreateTestGridUrlRequestSchema)
  .output(CreateTestGridUrlResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
