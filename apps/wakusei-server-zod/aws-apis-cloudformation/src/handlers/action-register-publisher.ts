import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionRegisterPublisher = os
  .route({
    method: 'GET',
    path: '/#Action=RegisterPublisher',
    description:
      '<p>Registers your account as a publisher of public extensions in the CloudFormation registry. Public extensions are available for use by all CloudFormation users. This publisher ID applies to your account in all Amazon Web Services Regions.</p> <p>For information about requirements for registering as a public extension publisher, see <a href="https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/publish-extension.html#publish-extension-prereqs">Registering your account to publish CloudFormation extensions</a> in the <i>CloudFormation CLI User Guide</i>.</p> <p/>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      AcceptTermsAndConditions: z.stringbool().exactOptional(),
      ConnectionArn: z
        .string()
        .regex(/arn:aws(-[\w]+)*:.+:.+:[0-9]{12}:.+/)
        .min(1)
        .max(256)
        .exactOptional(),
      Action: z.literal('RegisterPublisher'),
      Version: z.literal('2010-05-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionRegisterPublisher = os
  .route({
    method: 'POST',
    path: '/#Action=RegisterPublisher',
    description:
      '<p>Registers your account as a publisher of public extensions in the CloudFormation registry. Public extensions are available for use by all CloudFormation users. This publisher ID applies to your account in all Amazon Web Services Regions.</p> <p>For information about requirements for registering as a public extension publisher, see <a href="https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/publish-extension.html#publish-extension-prereqs">Registering your account to publish CloudFormation extensions</a> in the <i>CloudFormation CLI User Guide</i>.</p> <p/>',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('RegisterPublisher'), Version: z.literal('2010-05-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
