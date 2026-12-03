import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDeleteVirtualMFADevice = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteVirtualMFADevice',
    description:
      "<p>Deletes a virtual MFA device.</p> <note> <p> You must deactivate a user's virtual MFA device before you can delete it. For information about deactivating MFA devices, see <a>DeactivateMFADevice</a>. </p> </note>",
    successDescription: 'Success',
  })
  .input(
    type({
      SerialNumber: type('string')
        .and(/[\w+=\/:,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 9 || ctx.mustBe('at least 9 characters'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      Action: type("'DeleteVirtualMFADevice'"),
      Version: type("'2010-05-08'"),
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
  .input(type({ Action: type("'DeleteVirtualMFADevice'"), Version: type("'2010-05-08'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
