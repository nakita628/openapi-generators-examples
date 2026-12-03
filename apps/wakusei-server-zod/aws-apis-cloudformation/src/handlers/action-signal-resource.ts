import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionSignalResource = os
  .route({
    method: 'GET',
    path: '/#Action=SignalResource',
    description:
      "Sends a signal to the specified resource with a success or failure status. You can use the <code>SignalResource</code> operation in conjunction with a creation policy or update policy. CloudFormation doesn't proceed with a stack creation or update until resources receive the required number of signals or the timeout period is exceeded. The <code>SignalResource</code> operation is useful in cases where you want to send signals from anywhere other than an Amazon EC2 instance.",
    successDescription: 'Success',
  })
  .input(
    z.object({
      StackName: z
        .string()
        .regex(/([a-zA-Z][-a-zA-Z0-9]*)|(arn:\b(aws|aws-us-gov|aws-cn)\b:[-a-zA-Z0-9:\/._+]*)/)
        .min(1),
      LogicalResourceId: z.string(),
      UniqueId: z.string().min(1).max(64),
      Status: z.enum(['SUCCESS', 'FAILURE']),
      Action: z.literal('SignalResource'),
      Version: z.literal('2010-05-15'),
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
  .input(z.object({ Action: z.literal('SignalResource'), Version: z.literal('2010-05-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
