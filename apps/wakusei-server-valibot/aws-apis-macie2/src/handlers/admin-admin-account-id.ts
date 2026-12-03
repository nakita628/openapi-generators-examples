import { os } from '@orpc/server'
import * as v from 'valibot'
import { DisableOrganizationAdminAccountResponseSchema } from '../components'

export const deleteAdminAdminAccountId = os
  .route({
    method: 'DELETE',
    path: '/admin#adminAccountId',
    description:
      'Disables an account as the delegated Amazon Macie administrator account for an organization in Organizations.',
    successDescription: 'Success',
  })
  .input(v.object({ adminAccountId: v.string() }))
  .output(DisableOrganizationAdminAccountResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
