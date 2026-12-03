import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeleteAccountPasswordPolicy = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteAccountPasswordPolicy',
    description:
      'Deletes the password policy for the Amazon Web Services account. There are no parameters.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('DeleteAccountPasswordPolicy'),
      Version: z.literal('2010-05-08'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteAccountPasswordPolicy = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteAccountPasswordPolicy',
    description:
      'Deletes the password policy for the Amazon Web Services account. There are no parameters.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('DeleteAccountPasswordPolicy'),
      Version: z.literal('2010-05-08'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
