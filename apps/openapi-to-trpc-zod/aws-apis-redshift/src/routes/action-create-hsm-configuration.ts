import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TagSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateHsmConfigurationRouter = t.router({
  getActionCreateHsmConfiguration: t.procedure
    .input(
      z.object({
        HsmConfigurationIdentifier: z.string().max(2147483647),
        Description: z.string().max(2147483647),
        HsmIpAddress: z.string().max(2147483647),
        HsmPartitionName: z.string().max(2147483647),
        HsmPartitionPassword: z.string().max(2147483647),
        HsmServerPublicCertificate: z.string().max(2147483647),
        Tags: z.array(z.intersection(TagSchema, z.any())).exactOptional(),
        Action: z.literal('CreateHsmConfiguration'),
        Version: z.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateHsmConfiguration: t.procedure
    .input(
      z.object({ Action: z.literal('CreateHsmConfiguration'), Version: z.literal('2012-12-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
