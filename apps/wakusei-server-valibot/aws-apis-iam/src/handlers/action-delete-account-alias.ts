import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDeleteAccountAlias = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteAccountAlias',
    description:
      ' Deletes the specified Amazon Web Services account alias. For information about using an Amazon Web Services account alias, see <a href="https://docs.aws.amazon.com/signin/latest/userguide/CreateAccountAlias.html">Creating, deleting, and listing an Amazon Web Services account alias</a> in the <i>Amazon Web Services Sign-In User Guide</i>.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      AccountAlias: v.pipe(
        v.string(),
        v.regex(/^[a-z0-9]([a-z0-9]|-(?!-)){1,61}[a-z0-9]$/),
        v.minCodePoints(3),
        v.maxCodePoints(63),
      ),
      Action: v.literal('DeleteAccountAlias'),
      Version: v.literal('2010-05-08'),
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
  .input(v.object({ Action: v.literal('DeleteAccountAlias'), Version: v.literal('2010-05-08') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
