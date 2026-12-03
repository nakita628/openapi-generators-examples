import { os } from '@orpc/server'
import { type } from 'arktype'
import { DisableOrganizationAdminAccountResponseSchema } from '../components'

export const deleteAdminAdminAccountId = os
  .route({
    method: 'DELETE',
    path: '/admin#adminAccountId',
    description:
      'Disables an account as the delegated Amazon Macie administrator account for an organization in Organizations.',
    successDescription: 'Success',
  })
  .input(type({ adminAccountId: type('string') }))
  .output(DisableOrganizationAdminAccountResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
