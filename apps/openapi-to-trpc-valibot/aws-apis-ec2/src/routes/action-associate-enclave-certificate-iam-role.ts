import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionAssociateEnclaveCertificateIamRoleRouter = t.router({
  getActionAssociateEnclaveCertificateIamRole: t.procedure
    .input(
      v.object({
        CertificateArn: v.string(),
        RoleArn: v.string(),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('AssociateEnclaveCertificateIamRole'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAssociateEnclaveCertificateIamRole: t.procedure
    .input(
      v.object({
        Action: v.literal('AssociateEnclaveCertificateIamRole'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
