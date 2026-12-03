import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        MasterId: z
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
