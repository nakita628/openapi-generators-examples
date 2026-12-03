import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionImportKeyPairRouter = t.router({
  getActionImportKeyPair: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        KeyName: v.string(),
        PublicKeyMaterial: v.string(),
        TagSpecification: v.optional(v.array(v.intersect([TagSpecificationSchema, v.any()]))),
        Action: v.literal('ImportKeyPair'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionImportKeyPair: t.procedure
    .input(v.object({ Action: v.literal('ImportKeyPair'), Version: v.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
