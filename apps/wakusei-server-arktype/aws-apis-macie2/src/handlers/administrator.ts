import { os } from '@orpc/server'
import {
  DisassociateFromAdministratorAccountResponseSchema,
  GetAdministratorAccountResponseSchema,
} from '../components'

export const postAdministratorDisassociate = os
  .route({
    method: 'POST',
    path: '/administrator/disassociate',
    description: 'Disassociates a member account from its Amazon Macie administrator account.',
    successDescription: 'Success',
  })
  .output(DisassociateFromAdministratorAccountResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdministrator = os
  .route({
    method: 'GET',
    path: '/administrator',
    description:
      'Retrieves information about the Amazon Macie administrator account for an account.',
    successDescription: 'Success',
  })
  .output(GetAdministratorAccountResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
