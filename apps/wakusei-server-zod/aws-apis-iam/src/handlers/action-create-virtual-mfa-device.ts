import { os } from '@orpc/server'
import * as z from 'zod'
import { TagSchema } from '../components'

export const getActionCreateVirtualMFADevice = os
  .route({
    method: 'GET',
    path: '/#Action=CreateVirtualMFADevice',
    description:
      '<p>Creates a new virtual MFA device for the Amazon Web Services account. After creating the virtual MFA, use <a>EnableMFADevice</a> to attach the MFA device to an IAM user. For more information about creating and working with virtual MFA devices, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_VirtualMFA.html">Using a virtual MFA device</a> in the <i>IAM User Guide</i>.</p> <p>For information about the maximum number of MFA devices you can create, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_iam-quotas.html">IAM and STS quotas</a> in the <i>IAM User Guide</i>.</p> <important> <p>The seed information contained in the QR code and the Base32 string should be treated like any other secret access information. In other words, protect the seed information as you would your Amazon Web Services access keys or your passwords. After you provision your virtual device, you should ensure that the information is destroyed following secure procedures.</p> </important>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Path: z
        .string()
        .regex(/(\u002F)|(\u002F[\u0021-\u007E]+\u002F)/)
        .min(1)
        .max(512)
        .exactOptional(),
      VirtualMFADeviceName: z
        .string()
        .regex(/[\w+=,.@-]+/)
        .min(1),
      Tags: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(TagSchema).max(50),
        )
        .exactOptional(),
      Action: z.literal('CreateVirtualMFADevice'),
      Version: z.literal('2010-05-08'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCreateVirtualMFADevice = os
  .route({
    method: 'POST',
    path: '/#Action=CreateVirtualMFADevice',
    description:
      '<p>Creates a new virtual MFA device for the Amazon Web Services account. After creating the virtual MFA, use <a>EnableMFADevice</a> to attach the MFA device to an IAM user. For more information about creating and working with virtual MFA devices, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_VirtualMFA.html">Using a virtual MFA device</a> in the <i>IAM User Guide</i>.</p> <p>For information about the maximum number of MFA devices you can create, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_iam-quotas.html">IAM and STS quotas</a> in the <i>IAM User Guide</i>.</p> <important> <p>The seed information contained in the QR code and the Base32 string should be treated like any other secret access information. In other words, protect the seed information as you would your Amazon Web Services access keys or your passwords. After you provision your virtual device, you should ensure that the information is destroyed following secure procedures.</p> </important>',
    successDescription: 'Success',
  })
  .input(
    z.object({ Action: z.literal('CreateVirtualMFADevice'), Version: z.literal('2010-05-08') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
