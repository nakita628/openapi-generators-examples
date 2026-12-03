import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionRegisterPublisher = os
  .route({
    method: 'GET',
    path: '/#Action=RegisterPublisher',
    description:
      '<p>Registers your account as a publisher of public extensions in the CloudFormation registry. Public extensions are available for use by all CloudFormation users. This publisher ID applies to your account in all Amazon Web Services Regions.</p> <p>For information about requirements for registering as a public extension publisher, see <a href="https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/publish-extension.html#publish-extension-prereqs">Registering your account to publish CloudFormation extensions</a> in the <i>CloudFormation CLI User Guide</i>.</p> <p/>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      AcceptTermsAndConditions: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      ConnectionArn: v.optional(
        v.pipe(
          v.string(),
          v.regex(/arn:aws(-[\w]+)*:.+:.+:[0-9]{12}:.+/),
          v.minCodePoints(1),
          v.maxCodePoints(256),
        ),
      ),
      Action: v.literal('RegisterPublisher'),
      Version: v.literal('2010-05-15'),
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
  .input(v.object({ Action: v.literal('RegisterPublisher'), Version: v.literal('2010-05-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
