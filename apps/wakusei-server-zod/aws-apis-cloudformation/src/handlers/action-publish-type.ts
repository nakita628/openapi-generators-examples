import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionPublishType = os
  .route({
    method: 'GET',
    path: '/#Action=PublishType',
    description:
      '<p>Publishes the specified extension to the CloudFormation registry as a public extension in this Region. Public extensions are available for use by all CloudFormation users. For more information about publishing extensions, see <a href="https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/publish-extension.html">Publishing extensions to make them available for public use</a> in the <i>CloudFormation CLI User Guide</i>.</p> <p>To publish an extension, you must be registered as a publisher with CloudFormation. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_RegisterPublisher.html">RegisterPublisher</a>.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Type: z.enum(['RESOURCE', 'MODULE', 'HOOK']).exactOptional(),
      Arn: z
        .string()
        .regex(/arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:[0-9]{12}:type\/.+/)
        .max(1024)
        .exactOptional(),
      TypeName: z
        .string()
        .regex(/[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}/)
        .min(10)
        .max(204)
        .exactOptional(),
      PublicVersionNumber: z
        .string()
        .regex(/^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(.*)$/)
        .min(5)
        .exactOptional(),
      Action: z.literal('PublishType'),
      Version: z.literal('2010-05-15'),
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
  .input(z.object({ Action: z.literal('PublishType'), Version: z.literal('2010-05-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
