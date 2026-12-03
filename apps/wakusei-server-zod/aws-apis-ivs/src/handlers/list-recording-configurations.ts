import { os } from '@orpc/server'
import * as z from 'zod'
import { ListRecordingConfigurationsResponseSchema } from '../components'

export const postListRecordingConfigurations = os
  .route({
    method: 'POST',
    path: '/ListRecordingConfigurations',
    description:
      'Gets summary information about all recording configurations in your account, in the Amazon Web Services region where the API request is processed.',
    successDescription: 'Success',
  })
  .input(
    z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
  )
  .output(ListRecordingConfigurationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
