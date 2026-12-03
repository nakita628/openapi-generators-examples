import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TagSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateHsmConfigurationRouter = t.router({
  getActionCreateHsmConfiguration: t.procedure
    .input(
      v.object({
        HsmConfigurationIdentifier: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        Description: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        HsmIpAddress: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        HsmPartitionName: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        HsmPartitionPassword: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        HsmServerPublicCertificate: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        Tags: v.optional(v.array(v.intersect([TagSchema, v.any()]))),
        Action: v.literal('CreateHsmConfiguration'),
        Version: v.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateHsmConfiguration: t.procedure
    .input(
      v.object({ Action: v.literal('CreateHsmConfiguration'), Version: v.literal('2012-12-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
