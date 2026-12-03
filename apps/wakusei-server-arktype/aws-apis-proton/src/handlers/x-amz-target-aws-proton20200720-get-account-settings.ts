import { os } from '@orpc/server'
import { GetAccountSettingsInputSchema, GetAccountSettingsOutputSchema } from '../components'

export const postXAmzTargetAwsProton20200720GetAccountSettings = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AwsProton20200720.GetAccountSettings',
    description: 'Get detail data for Proton account-wide settings.',
    successDescription: 'Success',
  })
  .input(GetAccountSettingsInputSchema)
  .output(GetAccountSettingsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
