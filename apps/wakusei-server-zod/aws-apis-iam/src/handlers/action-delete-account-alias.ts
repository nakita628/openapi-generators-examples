import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeleteAccountAlias = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteAccountAlias',
    description:
      ' Deletes the specified Amazon Web Services account alias. For information about using an Amazon Web Services account alias, see <a href="https://docs.aws.amazon.com/signin/latest/userguide/CreateAccountAlias.html">Creating, deleting, and listing an Amazon Web Services account alias</a> in the <i>Amazon Web Services Sign-In User Guide</i>.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      AccountAlias: z
        .string()
        .regex(/^[a-z0-9]([a-z0-9]|-(?!-)){1,61}[a-z0-9]$/)
        .min(3)
        .max(63),
      Action: z.literal('DeleteAccountAlias'),
      Version: z.literal('2010-05-08'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteAccountAlias = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteAccountAlias',
    description:
      ' Deletes the specified Amazon Web Services account alias. For information about using an Amazon Web Services account alias, see <a href="https://docs.aws.amazon.com/signin/latest/userguide/CreateAccountAlias.html">Creating, deleting, and listing an Amazon Web Services account alias</a> in the <i>Amazon Web Services Sign-In User Guide</i>.',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('DeleteAccountAlias'), Version: z.literal('2010-05-08') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
