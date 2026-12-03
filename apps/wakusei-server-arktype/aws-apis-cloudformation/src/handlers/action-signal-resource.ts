import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionSignalResource = os
  .route({
    method: 'GET',
    path: '/#Action=SignalResource',
    description:
      "Sends a signal to the specified resource with a success or failure status. You can use the <code>SignalResource</code> operation in conjunction with a creation policy or update policy. CloudFormation doesn't proceed with a stack creation or update until resources receive the required number of signals or the timeout period is exceeded. The <code>SignalResource</code> operation is useful in cases where you want to send signals from anywhere other than an Amazon EC2 instance.",
    successDescription: 'Success',
  })
  .input(
    type({
      StackName: type('string')
        .and(/([a-zA-Z][-a-zA-Z0-9]*)|(arn:\b(aws|aws-us-gov|aws-cn)\b:[-a-zA-Z0-9:\/._+]*)/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
      LogicalResourceId: type('string'),
      UniqueId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      Status: type("'SUCCESS' | 'FAILURE'"),
      Action: type("'SignalResource'"),
      Version: type("'2010-05-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionSignalResource = os
  .route({
    method: 'POST',
    path: '/#Action=SignalResource',
    description:
      "Sends a signal to the specified resource with a success or failure status. You can use the <code>SignalResource</code> operation in conjunction with a creation policy or update policy. CloudFormation doesn't proceed with a stack creation or update until resources receive the required number of signals or the timeout period is exceeded. The <code>SignalResource</code> operation is useful in cases where you want to send signals from anywhere other than an Amazon EC2 instance.",
    successDescription: 'Success',
  })
  .input(type({ Action: type("'SignalResource'"), Version: type("'2010-05-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
