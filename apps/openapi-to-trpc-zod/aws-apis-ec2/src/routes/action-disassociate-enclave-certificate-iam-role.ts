import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDisassociateEnclaveCertificateIamRoleRouter = t.router({
  getActionDisassociateEnclaveCertificateIamRole: t.procedure
    .input(
      z.object({
        CertificateArn: z.string(),
        RoleArn: z.string(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('DisassociateEnclaveCertificateIamRole'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDisassociateEnclaveCertificateIamRole: t.procedure
    .input(
      z.object({
        Action: z.literal('DisassociateEnclaveCertificateIamRole'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
