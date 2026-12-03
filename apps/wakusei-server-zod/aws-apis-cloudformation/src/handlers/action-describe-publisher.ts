import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDescribePublisher = os
  .route({
    method: 'GET',
    path: '/#Action=DescribePublisher',
    description:
      '<p>Returns information about a CloudFormation extension publisher.</p> <p>If you don\'t supply a <code>PublisherId</code>, and you have registered as an extension publisher, <code>DescribePublisher</code> returns information about your own publisher account.</p> <p>For more information about registering as a publisher, see:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_RegisterPublisher.html">RegisterPublisher</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/publish-extension.html">Publishing extensions to make them available for public use</a> in the <i>CloudFormation CLI User Guide</i> </p> </li> </ul>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      PublisherId: z
        .string()
        .regex(/[0-9a-zA-Z]{12,40}/)
        .min(1)
        .max(40)
        .exactOptional(),
      Action: z.literal('DescribePublisher'),
      Version: z.literal('2010-05-15'),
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
  .input(z.object({ Action: z.literal('DescribePublisher'), Version: z.literal('2010-05-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
