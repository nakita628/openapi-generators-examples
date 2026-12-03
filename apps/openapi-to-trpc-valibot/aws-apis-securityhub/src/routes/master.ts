import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AcceptInvitationResponseSchema,
  DisassociateFromMasterAccountResponseSchema,
  GetMasterAccountResponseSchema,
} from '../components'

const t = initTRPC.create()

export const masterRouter = t.router({
  getMaster: t.procedure.output(GetMasterAccountResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postMaster: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMasterDisassociate: t.procedure
    .output(DisassociateFromMasterAccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
