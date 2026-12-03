import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListRecordingConfigurationsResponseSchema } from '../components'

export const postListRecordingConfigurations = os
  .route({
    method: 'POST',
    path: '/ListRecordingConfigurations',
    description:
      'Gets summary information about all recording configurations in your account, in the Amazon Web Services region where the API request is processed.',
    successDescription: 'Success',
  })
  .input(type({ 'maxResults?': type('string'), 'nextToken?': type('string') }))
  .output(ListRecordingConfigurationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
