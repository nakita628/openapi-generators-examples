import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CalculatediscountsandtaxesBundlesRequestSchema } from '../components'

const t = initTRPC.create()

export const pubRouter = t.router({
  postPubBundles: t.procedure
    .input(Schema.toStandardSchemaV1(CalculatediscountsandtaxesBundlesRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
