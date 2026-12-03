import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionListExports = os
  .route({
    method: 'GET',
    path: '/#Action=ListExports',
    description:
      '<p>Lists all exported output values in the account and Region in which you call this action. Use this action to see the exported output values that you can import into other stacks. To import values, use the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/intrinsic-function-reference-importvalue.html"> Fn::ImportValue</a> function.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-exports.html"> CloudFormation export stack output values</a>.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      NextToken: z.string().min(1).max(1024).exactOptional(),
      Action: z.literal('ListExports'),
      Version: z.literal('2010-05-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionListExports = os
  .route({
    method: 'POST',
    path: '/#Action=ListExports',
    description:
      '<p>Lists all exported output values in the account and Region in which you call this action. Use this action to see the exported output values that you can import into other stacks. To import values, use the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/intrinsic-function-reference-importvalue.html"> Fn::ImportValue</a> function.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-exports.html"> CloudFormation export stack output values</a>.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      NextToken: z.string().exactOptional(),
      Action: z.literal('ListExports'),
      Version: z.literal('2010-05-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
