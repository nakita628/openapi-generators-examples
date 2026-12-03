import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeactivateMFADevice = os
  .route({
    method: 'GET',
    path: '/#Action=DeactivateMFADevice',
    description:
      '<p>Deactivates the specified MFA device and removes it from association with the user name for which it was originally enabled.</p> <p>For more information about creating and working with virtual MFA devices, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_VirtualMFA.html">Enabling a virtual multi-factor authentication (MFA) device</a> in the <i>IAM User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      UserName: z
        .string()
        .regex(/[\w+=,.@-]+/)
        .min(1)
        .max(128),
      SerialNumber: z
        .string()
        .regex(/[\w+=\/:,.@-]+/)
        .min(9)
        .max(256),
      Action: z.literal('DeactivateMFADevice'),
      Version: z.literal('2010-05-08'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeactivateMFADevice = os
  .route({
    method: 'POST',
    path: '/#Action=DeactivateMFADevice',
    description:
      '<p>Deactivates the specified MFA device and removes it from association with the user name for which it was originally enabled.</p> <p>For more information about creating and working with virtual MFA devices, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_VirtualMFA.html">Enabling a virtual multi-factor authentication (MFA) device</a> in the <i>IAM User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('DeactivateMFADevice'), Version: z.literal('2010-05-08') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
