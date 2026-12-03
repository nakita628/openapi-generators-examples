import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateKeyPairRouter = t.router({
  getActionCreateKeyPair: t.procedure
    .input(
      v.object({
        KeyName: v.string(),
        DryRun: v.optional(v.boolean()),
        KeyType: v.optional(v.picklist(['rsa', 'ed25519'])),
        TagSpecification: v.optional(v.array(v.intersect([TagSpecificationSchema, v.any()]))),
        KeyFormat: v.optional(v.picklist(['pem', 'ppk'])),
        Action: v.literal('CreateKeyPair'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateKeyPair: t.procedure
    .input(v.object({ Action: v.literal('CreateKeyPair'), Version: v.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
