import { os } from '@orpc/server'
import { GetContactMethodsRequestSchema, GetContactMethodsResultSchema } from '../components'

export const postXAmzTargetLightsail20161128GetContactMethods = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.GetContactMethods',
    description:
      '<p>Returns information about the configured contact methods. Specify a protocol in your request to return information about a specific contact method.</p> <p>A contact method is used to send you notifications about your Amazon Lightsail resources. You can add one email address and one mobile phone number contact method in each Amazon Web Services Region. However, SMS text messaging is not supported in some Amazon Web Services Regions, and SMS text messages cannot be sent to some countries/regions. For more information, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-notifications">Notifications in Amazon Lightsail</a>.</p>',
    successDescription: 'Success',
  })
  .input(GetContactMethodsRequestSchema)
  .output(GetContactMethodsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
