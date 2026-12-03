import { os } from '@orpc/server'
import { GetUICustomizationRequestSchema, GetUICustomizationResponseSchema } from '../components'

export const postXAmzTargetAWSCognitoIdentityProviderServiceGetUICustomization = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSCognitoIdentityProviderService.GetUICustomization',
    description:
      "Gets the user interface (UI) Customization information for a particular app client's app UI, if any such information exists for the client. If nothing is set for the particular client, but there is an existing pool level customization (the app <code>clientId</code> is <code>ALL</code>), then that information is returned. If nothing is present, then an empty shape is returned.",
    successDescription: 'Success',
  })
  .input(GetUICustomizationRequestSchema)
  .output(GetUICustomizationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
