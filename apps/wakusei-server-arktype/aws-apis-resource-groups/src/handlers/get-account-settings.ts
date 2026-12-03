import { os } from '@orpc/server'
import { GetAccountSettingsOutputSchema } from '../components'

export const postGetAccountSettings = os
  .route({
    method: 'POST',
    path: '/get-account-settings',
    description: 'Retrieves the current status of optional features in Resource Groups.',
    successDescription: 'Success',
  })
  .output(GetAccountSettingsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
