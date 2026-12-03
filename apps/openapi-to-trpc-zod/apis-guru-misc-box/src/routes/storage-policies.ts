import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { StoragePoliciesSchema, StoragePolicySchema } from '../components'

const t = initTRPC.create()

export const storagePoliciesRouter = t.router({
  getStoragePolicies: t.procedure
    .input(
      z.object({
        fields: z.array(z.string()).exactOptional(),
        marker: z.string().exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().max(1000n))
          .exactOptional(),
      }),
    )
    .output(StoragePoliciesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoragePoliciesStoragePolicyId: t.procedure
    .input(z.object({ storage_policy_id: z.string() }))
    .output(StoragePolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
