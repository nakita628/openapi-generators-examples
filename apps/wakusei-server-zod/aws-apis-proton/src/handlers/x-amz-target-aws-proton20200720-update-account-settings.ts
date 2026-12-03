import { os } from '@orpc/server'
import { UpdateAccountSettingsInputSchema, UpdateAccountSettingsOutputSchema } from '../components'

export const postXAmzTargetAwsProton20200720UpdateAccountSettings = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AwsProton20200720.UpdateAccountSettings',
    description:
      'Update Proton settings that are used for multiple services in the Amazon Web Services account.',
    successDescription: 'Success',
  })
  .input(UpdateAccountSettingsInputSchema)
  .output(UpdateAccountSettingsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
