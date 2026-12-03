import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeleteVirtualMFADevice = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteVirtualMFADevice',
    description:
      "<p>Deletes a virtual MFA device.</p> <note> <p> You must deactivate a user's virtual MFA device before you can delete it. For information about deactivating MFA devices, see <a>DeactivateMFADevice</a>. </p> </note>",
    successDescription: 'Success',
  })
  .input(
    z.object({
      SerialNumber: z
        .string()
        .regex(/[\w+=\/:,.@-]+/)
        .min(9)
        .max(256),
      Action: z.literal('DeleteVirtualMFADevice'),
      Version: z.literal('2010-05-08'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteVirtualMFADevice = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteVirtualMFADevice',
    description:
      "<p>Deletes a virtual MFA device.</p> <note> <p> You must deactivate a user's virtual MFA device before you can delete it. For information about deactivating MFA devices, see <a>DeactivateMFADevice</a>. </p> </note>",
    successDescription: 'Success',
  })
  .input(
    z.object({ Action: z.literal('DeleteVirtualMFADevice'), Version: z.literal('2010-05-08') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
