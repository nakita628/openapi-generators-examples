import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionUpdateTerminationProtection = os
  .route({
    method: 'GET',
    path: '/#Action=UpdateTerminationProtection',
    description:
      '<p>Updates termination protection for the specified stack. If a user attempts to delete a stack with termination protection enabled, the operation fails and the stack remains unchanged. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-protect-stacks.html">Protecting a Stack From Being Deleted</a> in the <i>CloudFormation User Guide</i>.</p> <p>For <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-nested-stacks.html">nested stacks</a>, termination protection is set on the root stack and can\'t be changed directly on the nested stack.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      EnableTerminationProtection: z.stringbool(),
      StackName: z
        .string()
        .regex(/([a-zA-Z][-a-zA-Z0-9]*)|(arn:\b(aws|aws-us-gov|aws-cn)\b:[-a-zA-Z0-9:\/._+]*)/)
        .min(1),
      Action: z.literal('UpdateTerminationProtection'),
      Version: z.literal('2010-05-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionUpdateTerminationProtection = os
  .route({
    method: 'POST',
    path: '/#Action=UpdateTerminationProtection',
    description:
      '<p>Updates termination protection for the specified stack. If a user attempts to delete a stack with termination protection enabled, the operation fails and the stack remains unchanged. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-protect-stacks.html">Protecting a Stack From Being Deleted</a> in the <i>CloudFormation User Guide</i>.</p> <p>For <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-nested-stacks.html">nested stacks</a>, termination protection is set on the root stack and can\'t be changed directly on the nested stack.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('UpdateTerminationProtection'),
      Version: z.literal('2010-05-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
