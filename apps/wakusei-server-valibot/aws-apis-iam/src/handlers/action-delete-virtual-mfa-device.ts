import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDeleteVirtualMFADevice = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteVirtualMFADevice',
    description:
      "<p>Deletes a virtual MFA device.</p> <note> <p> You must deactivate a user's virtual MFA device before you can delete it. For information about deactivating MFA devices, see <a>DeactivateMFADevice</a>. </p> </note>",
    successDescription: 'Success',
  })
  .input(
    v.object({
      SerialNumber: v.pipe(
        v.string(),
        v.regex(/[\w+=\/:,.@-]+/),
        v.minCodePoints(9),
        v.maxCodePoints(256),
      ),
      Action: v.literal('DeleteVirtualMFADevice'),
      Version: v.literal('2010-05-08'),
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
    v.object({ Action: v.literal('DeleteVirtualMFADevice'), Version: v.literal('2010-05-08') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
