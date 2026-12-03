import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionPublishType = os
  .route({
    method: 'GET',
    path: '/#Action=PublishType',
    description:
      '<p>Publishes the specified extension to the CloudFormation registry as a public extension in this Region. Public extensions are available for use by all CloudFormation users. For more information about publishing extensions, see <a href="https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/publish-extension.html">Publishing extensions to make them available for public use</a> in the <i>CloudFormation CLI User Guide</i>.</p> <p>To publish an extension, you must be registered as a publisher with CloudFormation. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_RegisterPublisher.html">RegisterPublisher</a>.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      'Type?': type("'RESOURCE' | 'MODULE' | 'HOOK'"),
      'Arn?': type('string')
        .and(/arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:[0-9]{12}:type\/.+/)
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      'TypeName?': type('string')
        .and(/[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}/)
        .narrow((data, ctx) => [...data].length >= 10 || ctx.mustBe('at least 10 characters'))
        .narrow((data, ctx) => [...data].length <= 204 || ctx.mustBe('at most 204 characters')),
      'PublicVersionNumber?': type('string')
        .and(/^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(.*)$/)
        .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters')),
      Action: type("'PublishType'"),
      Version: type("'2010-05-15'"),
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
  .input(type({ Action: type("'PublishType'"), Version: type("'2010-05-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
