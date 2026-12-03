import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDeleteAccountPasswordPolicy = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteAccountPasswordPolicy',
    description:
      'Deletes the password policy for the Amazon Web Services account. There are no parameters.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DeleteAccountPasswordPolicy'"), Version: type("'2010-05-08'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteAccountPasswordPolicy = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteAccountPasswordPolicy',
    description:
      'Deletes the password policy for the Amazon Web Services account. There are no parameters.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DeleteAccountPasswordPolicy'"), Version: type("'2010-05-08'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
