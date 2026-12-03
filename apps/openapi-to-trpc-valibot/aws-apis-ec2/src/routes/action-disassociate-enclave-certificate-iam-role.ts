import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDisassociateEnclaveCertificateIamRoleRouter = t.router({
  getActionDisassociateEnclaveCertificateIamRole: t.procedure
    .input(
      v.object({
        CertificateArn: v.string(),
        RoleArn: v.string(),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('DisassociateEnclaveCertificateIamRole'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDisassociateEnclaveCertificateIamRole: t.procedure
    .input(
      v.object({
        Action: v.literal('DisassociateEnclaveCertificateIamRole'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
