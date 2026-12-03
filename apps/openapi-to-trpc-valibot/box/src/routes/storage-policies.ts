import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { StoragePoliciesSchema, StoragePolicySchema } from '../components'

const t = initTRPC.create()

export const storagePoliciesRouter = t.router({
  getStoragePolicies: t.procedure
    .input(
      v.partial(
        v.object({
          fields: v.array(v.string()),
          marker: v.string(),
          limit: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        }),
      ),
    )
    .output(StoragePoliciesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoragePoliciesStoragePolicyId: t.procedure
    .input(v.object({ storage_policy_id: v.string() }))
    .output(StoragePolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
