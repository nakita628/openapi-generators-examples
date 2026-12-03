import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionGetAccountPasswordPolicy = os
  .route({
    method: 'GET',
    path: '/#Action=GetAccountPasswordPolicy',
    description:
      'Retrieves the password policy for the Amazon Web Services account. This tells you the complexity requirements and mandatory rotation periods for the IAM user passwords in your account. For more information about using a password policy, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_ManagingPasswordPolicies.html">Managing an IAM password policy</a>.',
    successDescription: 'Success',
  })
  .input(
    z.object({ Action: z.literal('GetAccountPasswordPolicy'), Version: z.literal('2010-05-08') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionGetAccountPasswordPolicy = os
  .route({
    method: 'POST',
    path: '/#Action=GetAccountPasswordPolicy',
    description:
      'Retrieves the password policy for the Amazon Web Services account. This tells you the complexity requirements and mandatory rotation periods for the IAM user passwords in your account. For more information about using a password policy, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_ManagingPasswordPolicies.html">Managing an IAM password policy</a>.',
    successDescription: 'Success',
  })
  .input(
    z.object({ Action: z.literal('GetAccountPasswordPolicy'), Version: z.literal('2010-05-08') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
