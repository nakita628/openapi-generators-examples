import { os } from '@orpc/server'
import {
  DisassociateFromMasterAccountResponseSchema,
  GetMasterAccountResponseSchema,
} from '../components'

export const postMasterDisassociate = os
  .route({
    method: 'POST',
    path: '/master/disassociate',
    description:
      '(Deprecated) Disassociates a member account from its Amazon Macie administrator account. This operation has been replaced by the <link  linkend="DisassociateFromAdministratorAccount">DisassociateFromAdministratorAccount</link> operation.',
    successDescription: 'Success',
  })
  .output(DisassociateFromMasterAccountResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMaster = os
  .route({
    method: 'GET',
    path: '/master',
    description:
      '(Deprecated) Retrieves information about the Amazon Macie administrator account for an account. This operation has been replaced by the <link  linkend="GetAdministratorAccount">GetAdministratorAccount</link> operation.',
    successDescription: 'Success',
  })
  .output(GetMasterAccountResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
