import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionGetAssociatedEnclaveCertificateIamRolesRouter = t.router({
  getActionGetAssociatedEnclaveCertificateIamRoles: t.procedure
    .input(
      v.object({
        CertificateArn: v.string(),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('GetAssociatedEnclaveCertificateIamRoles'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetAssociatedEnclaveCertificateIamRoles: t.procedure
    .input(
      v.object({
        Action: v.literal('GetAssociatedEnclaveCertificateIamRoles'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
