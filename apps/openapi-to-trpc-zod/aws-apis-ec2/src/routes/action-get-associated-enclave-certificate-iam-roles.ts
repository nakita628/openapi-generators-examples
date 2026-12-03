import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionGetAssociatedEnclaveCertificateIamRolesRouter = t.router({
  getActionGetAssociatedEnclaveCertificateIamRoles: t.procedure
    .input(
      z.object({
        CertificateArn: z.string(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('GetAssociatedEnclaveCertificateIamRoles'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetAssociatedEnclaveCertificateIamRoles: t.procedure
    .input(
      z.object({
        Action: z.literal('GetAssociatedEnclaveCertificateIamRoles'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
