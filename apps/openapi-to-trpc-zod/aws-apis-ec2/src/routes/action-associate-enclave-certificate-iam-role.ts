import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionAssociateEnclaveCertificateIamRoleRouter = t.router({
  getActionAssociateEnclaveCertificateIamRole: t.procedure
    .input(
      z.object({
        CertificateArn: z.string(),
        RoleArn: z.string(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('AssociateEnclaveCertificateIamRole'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAssociateEnclaveCertificateIamRole: t.procedure
    .input(
      z.object({
        Action: z.literal('AssociateEnclaveCertificateIamRole'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
