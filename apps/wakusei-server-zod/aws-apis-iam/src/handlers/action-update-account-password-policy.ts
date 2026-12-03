import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionUpdateAccountPasswordPolicy = os
  .route({
    method: 'GET',
    path: '/#Action=UpdateAccountPasswordPolicy',
    description:
      '<p>Updates the password policy settings for the Amazon Web Services account.</p> <note> <p>This operation does not support partial updates. No parameters are required, but if you do not specify a parameter, that parameter\'s value reverts to its default value. See the <b>Request Parameters</b> section for each parameter\'s default value. Also note that some parameters do not allow the default parameter to be explicitly set. Instead, to invoke the default value, do not include that parameter when you invoke the operation.</p> </note> <p> For more information about using a password policy, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_ManagingPasswordPolicies.html">Managing an IAM password policy</a> in the <i>IAM User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MinimumPasswordLength: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(6).max(128),
        )
        .exactOptional(),
      RequireSymbols: z.stringbool().exactOptional(),
      RequireNumbers: z.stringbool().exactOptional(),
      RequireUppercaseCharacters: z.stringbool().exactOptional(),
      RequireLowercaseCharacters: z.stringbool().exactOptional(),
      AllowUsersToChangePassword: z.stringbool().exactOptional(),
      MaxPasswordAge: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1095),
        )
        .exactOptional(),
      PasswordReusePrevention: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(24),
        )
        .exactOptional(),
      HardExpiry: z.stringbool().exactOptional(),
      Action: z.literal('UpdateAccountPasswordPolicy'),
      Version: z.literal('2010-05-08'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionUpdateAccountPasswordPolicy = os
  .route({
    method: 'POST',
    path: '/#Action=UpdateAccountPasswordPolicy',
    description:
      '<p>Updates the password policy settings for the Amazon Web Services account.</p> <note> <p>This operation does not support partial updates. No parameters are required, but if you do not specify a parameter, that parameter\'s value reverts to its default value. See the <b>Request Parameters</b> section for each parameter\'s default value. Also note that some parameters do not allow the default parameter to be explicitly set. Instead, to invoke the default value, do not include that parameter when you invoke the operation.</p> </note> <p> For more information about using a password policy, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_ManagingPasswordPolicies.html">Managing an IAM password policy</a> in the <i>IAM User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('UpdateAccountPasswordPolicy'),
      Version: z.literal('2010-05-08'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
