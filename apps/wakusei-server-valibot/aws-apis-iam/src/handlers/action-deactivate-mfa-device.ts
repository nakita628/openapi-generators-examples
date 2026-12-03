import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDeactivateMFADevice = os
  .route({
    method: 'GET',
    path: '/#Action=DeactivateMFADevice',
    description:
      '<p>Deactivates the specified MFA device and removes it from association with the user name for which it was originally enabled.</p> <p>For more information about creating and working with virtual MFA devices, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_VirtualMFA.html">Enabling a virtual multi-factor authentication (MFA) device</a> in the <i>IAM User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      UserName: v.pipe(
        v.string(),
        v.regex(/[\w+=,.@-]+/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
      SerialNumber: v.pipe(
        v.string(),
        v.regex(/[\w+=\/:,.@-]+/),
        v.minCodePoints(9),
        v.maxCodePoints(256),
      ),
      Action: v.literal('DeactivateMFADevice'),
      Version: v.literal('2010-05-08'),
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
  .input(v.object({ Action: v.literal('DeactivateMFADevice'), Version: v.literal('2010-05-08') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
