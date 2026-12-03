import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionPublishType = os
  .route({
    method: 'GET',
    path: '/#Action=PublishType',
    description:
      '<p>Publishes the specified extension to the CloudFormation registry as a public extension in this Region. Public extensions are available for use by all CloudFormation users. For more information about publishing extensions, see <a href="https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/publish-extension.html">Publishing extensions to make them available for public use</a> in the <i>CloudFormation CLI User Guide</i>.</p> <p>To publish an extension, you must be registered as a publisher with CloudFormation. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_RegisterPublisher.html">RegisterPublisher</a>.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Type: v.optional(v.picklist(['RESOURCE', 'MODULE', 'HOOK'])),
      Arn: v.optional(
        v.pipe(
          v.string(),
          v.regex(/arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:[0-9]{12}:type\/.+/),
          v.maxCodePoints(1024),
        ),
      ),
      TypeName: v.optional(
        v.pipe(
          v.string(),
          v.regex(/[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}/),
          v.minCodePoints(10),
          v.maxCodePoints(204),
        ),
      ),
      PublicVersionNumber: v.optional(
        v.pipe(v.string(), v.regex(/^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(.*)$/), v.minCodePoints(5)),
      ),
      Action: v.literal('PublishType'),
      Version: v.literal('2010-05-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionPublishType = os
  .route({
    method: 'POST',
    path: '/#Action=PublishType',
    description:
      '<p>Publishes the specified extension to the CloudFormation registry as a public extension in this Region. Public extensions are available for use by all CloudFormation users. For more information about publishing extensions, see <a href="https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/publish-extension.html">Publishing extensions to make them available for public use</a> in the <i>CloudFormation CLI User Guide</i>.</p> <p>To publish an extension, you must be registered as a publisher with CloudFormation. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_RegisterPublisher.html">RegisterPublisher</a>.</p>',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('PublishType'), Version: v.literal('2010-05-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
