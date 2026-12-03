import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AcceptAdministratorInvitationResponseSchema,
  DisassociateFromAdministratorAccountResponseSchema,
  GetAdministratorAccountResponseSchema,
} from '../components'

export const getAdministrator = os
  .route({
    method: 'GET',
    path: '/administrator',
    description:
      '<p>Provides the details for the Security Hub administrator account for the current member account.</p> <p>Can be used by both member accounts that are managed using Organizations and accounts that were invited manually.</p>',
    successDescription: 'Success',
  })
  .output(GetAdministratorAccountResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdministrator = os
  .route({
    method: 'POST',
    path: '/administrator',
    description:
      '<p>Accepts the invitation to be a member account and be monitored by the Security Hub administrator account that the invitation was sent from.</p> <p>This operation is only used by member accounts that are not added through Organizations.</p> <p>When the member account accepts the invitation, permission is granted to the administrator account to view findings generated in the member account.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      AdministratorId: z
        .string()
        .regex(/.*\S.*/)
        .meta({
          description:
            'The account ID of the Security Hub administrator account that sent the invitation.',
        }),
      InvitationId: z
        .string()
        .regex(/.*\S.*/)
        .meta({
          description:
            'The identifier of the invitation sent from the Security Hub administrator account.',
        }),
    }),
  )
  .output(AcceptAdministratorInvitationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdministratorDisassociate = os
  .route({
    method: 'POST',
    path: '/administrator/disassociate',
    description:
      '<p>Disassociates the current Security Hub member account from the associated administrator account.</p> <p>This operation is only used by accounts that are not part of an organization. For organization accounts, only the administrator account can disassociate a member account.</p>',
    successDescription: 'Success',
  })
  .output(DisassociateFromAdministratorAccountResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
