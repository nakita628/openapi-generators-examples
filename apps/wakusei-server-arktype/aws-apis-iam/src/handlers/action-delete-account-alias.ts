import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDeleteAccountAlias = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteAccountAlias',
    description:
      ' Deletes the specified Amazon Web Services account alias. For information about using an Amazon Web Services account alias, see <a href="https://docs.aws.amazon.com/signin/latest/userguide/CreateAccountAlias.html">Creating, deleting, and listing an Amazon Web Services account alias</a> in the <i>Amazon Web Services Sign-In User Guide</i>.',
    successDescription: 'Success',
  })
  .input(
    type({
      AccountAlias: type('string')
        .and(/^[a-z0-9]([a-z0-9]|-(?!-)){1,61}[a-z0-9]$/)
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters')),
      Action: type("'DeleteAccountAlias'"),
      Version: type("'2010-05-08'"),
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
  .input(type({ Action: type("'DeleteAccountAlias'"), Version: type("'2010-05-08'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
