import { os } from '@orpc/server'
import { GetAccountSettingsResponseSchema } from '../components'

export const get20160819AccountSettings = os
  .route({
    method: 'GET',
    path: '/2016-08-19/account-settings/',
    description:
      'Retrieves details about your account\'s <a href="https://docs.aws.amazon.com/lambda/latest/dg/limits.html">limits</a> and usage in an Amazon Web Services Region.',
    successDescription: 'Success',
  })
  .output(GetAccountSettingsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
