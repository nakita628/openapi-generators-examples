import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDescribePublisher = os
  .route({
    method: 'GET',
    path: '/#Action=DescribePublisher',
    description:
      '<p>Returns information about a CloudFormation extension publisher.</p> <p>If you don\'t supply a <code>PublisherId</code>, and you have registered as an extension publisher, <code>DescribePublisher</code> returns information about your own publisher account.</p> <p>For more information about registering as a publisher, see:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_RegisterPublisher.html">RegisterPublisher</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/publish-extension.html">Publishing extensions to make them available for public use</a> in the <i>CloudFormation CLI User Guide</i> </p> </li> </ul>',
    successDescription: 'Success',
  })
  .input(
    type({
      'PublisherId?': type('string')
        .and(/[0-9a-zA-Z]{12,40}/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters')),
      Action: type("'DescribePublisher'"),
      Version: type("'2010-05-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribePublisher = os
  .route({
    method: 'POST',
    path: '/#Action=DescribePublisher',
    description:
      '<p>Returns information about a CloudFormation extension publisher.</p> <p>If you don\'t supply a <code>PublisherId</code>, and you have registered as an extension publisher, <code>DescribePublisher</code> returns information about your own publisher account.</p> <p>For more information about registering as a publisher, see:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_RegisterPublisher.html">RegisterPublisher</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/publish-extension.html">Publishing extensions to make them available for public use</a> in the <i>CloudFormation CLI User Guide</i> </p> </li> </ul>',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DescribePublisher'"), Version: type("'2010-05-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
