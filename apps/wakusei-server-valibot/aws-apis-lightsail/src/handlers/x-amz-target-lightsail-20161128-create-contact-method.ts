import { os } from '@orpc/server'
import { CreateContactMethodRequestSchema, CreateContactMethodResultSchema } from '../components'

export const postXAmzTargetLightsail20161128CreateContactMethod = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.CreateContactMethod',
    description:
      '<p>Creates an email or SMS text message contact method.</p> <p>A contact method is used to send you notifications about your Amazon Lightsail resources. You can add one email address and one mobile phone number contact method in each Amazon Web Services Region. However, SMS text messaging is not supported in some Amazon Web Services Regions, and SMS text messages cannot be sent to some countries/regions. For more information, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-notifications">Notifications in Amazon Lightsail</a>.</p>',
    successDescription: 'Success',
  })
  .input(CreateContactMethodRequestSchema)
  .output(CreateContactMethodResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
