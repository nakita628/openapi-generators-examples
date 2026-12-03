import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionResyncMFADevice = os
  .route({
    method: 'GET',
    path: '/#Action=ResyncMFADevice',
    description:
      '<p>Synchronizes the specified MFA device with its IAM resource object on the Amazon Web Services servers.</p> <p>For more information about creating and working with virtual MFA devices, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_VirtualMFA.html">Using a virtual MFA device</a> in the <i>IAM User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      UserName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      SerialNumber: type('string')
        .and(/[\w+=\/:,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 9 || ctx.mustBe('at least 9 characters'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      AuthenticationCode1: type('string')
        .and(/[\d]+/)
        .narrow((data, ctx) => [...data].length === 6 || ctx.mustBe('exactly 6 characters')),
      AuthenticationCode2: type('string')
        .and(/[\d]+/)
        .narrow((data, ctx) => [...data].length === 6 || ctx.mustBe('exactly 6 characters')),
      Action: type("'ResyncMFADevice'"),
      Version: type("'2010-05-08'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionResyncMFADevice = os
  .route({
    method: 'POST',
    path: '/#Action=ResyncMFADevice',
    description:
      '<p>Synchronizes the specified MFA device with its IAM resource object on the Amazon Web Services servers.</p> <p>For more information about creating and working with virtual MFA devices, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_VirtualMFA.html">Using a virtual MFA device</a> in the <i>IAM User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'ResyncMFADevice'"), Version: type("'2010-05-08'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
