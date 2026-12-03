import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AcceptInvitationResponseSchema,
  DisassociateFromMasterAccountResponseSchema,
  GetMasterAccountResponseSchema,
} from '../components'

export const getMaster = os
  .route({
    method: 'GET',
    path: '/master',
    description:
      '<p>This method is deprecated. Instead, use <code>GetAdministratorAccount</code>.</p> <p>The Security Hub console continues to use <code>GetMasterAccount</code>. It will eventually change to use <code>GetAdministratorAccount</code>. Any IAM policies that specifically control access to this function must continue to use <code>GetMasterAccount</code>. You should also add <code>GetAdministratorAccount</code> to your policies to ensure that the correct permissions are in place after the console begins to use <code>GetAdministratorAccount</code>.</p> <p>Provides the details for the Security Hub administrator account for the current member account.</p> <p>Can be used by both member accounts that are managed using Organizations and accounts that were invited manually.</p>',
    deprecated: true,
    successDescription: 'Success',
  })
  .output(GetMasterAccountResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMaster = os
  .route({
    method: 'POST',
    path: '/master',
    description:
      '<p>This method is deprecated. Instead, use <code>AcceptAdministratorInvitation</code>.</p> <p>The Security Hub console continues to use <code>AcceptInvitation</code>. It will eventually change to use <code>AcceptAdministratorInvitation</code>. Any IAM policies that specifically control access to this function must continue to use <code>AcceptInvitation</code>. You should also add <code>AcceptAdministratorInvitation</code> to your policies to ensure that the correct permissions are in place after the console begins to use <code>AcceptAdministratorInvitation</code>.</p> <p>Accepts the invitation to be a member account and be monitored by the Security Hub administrator account that the invitation was sent from.</p> <p>This operation is only used by member accounts that are not added through Organizations.</p> <p>When the member account accepts the invitation, permission is granted to the administrator account to view findings generated in the member account.</p>',
    deprecated: true,
    successDescription: 'Success',
  })
  .input(
    v.object({
      MasterId: v.pipe(
        v.pipe(v.string(), v.regex(/.*\S.*/)),
        v.description(
          'The account ID of the Security Hub administrator account that sent the invitation.',
        ),
      ),
      InvitationId: v.pipe(
        v.pipe(v.string(), v.regex(/.*\S.*/)),
        v.description(
          'The identifier of the invitation sent from the Security Hub administrator account.',
        ),
      ),
    }),
  )
  .output(AcceptInvitationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMasterDisassociate = os
  .route({
    method: 'POST',
    path: '/master/disassociate',
    description:
      '<p>This method is deprecated. Instead, use <code>DisassociateFromAdministratorAccount</code>.</p> <p>The Security Hub console continues to use <code>DisassociateFromMasterAccount</code>. It will eventually change to use <code>DisassociateFromAdministratorAccount</code>. Any IAM policies that specifically control access to this function must continue to use <code>DisassociateFromMasterAccount</code>. You should also add <code>DisassociateFromAdministratorAccount</code> to your policies to ensure that the correct permissions are in place after the console begins to use <code>DisassociateFromAdministratorAccount</code>.</p> <p>Disassociates the current Security Hub member account from the associated administrator account.</p> <p>This operation is only used by accounts that are not part of an organization. For organization accounts, only the administrator account can disassociate a member account.</p>',
    deprecated: true,
    successDescription: 'Success',
  })
  .output(DisassociateFromMasterAccountResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
