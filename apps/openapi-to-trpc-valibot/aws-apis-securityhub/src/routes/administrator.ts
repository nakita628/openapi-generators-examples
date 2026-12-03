import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AcceptAdministratorInvitationResponseSchema,
  DisassociateFromAdministratorAccountResponseSchema,
  GetAdministratorAccountResponseSchema,
} from '../components'

const t = initTRPC.create()

export const administratorRouter = t.router({
  getAdministrator: t.procedure.output(GetAdministratorAccountResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAdministrator: t.procedure
    .input(
      v.object({
        AdministratorId: v.pipe(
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
    .output(AcceptAdministratorInvitationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdministratorDisassociate: t.procedure
    .output(DisassociateFromAdministratorAccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
