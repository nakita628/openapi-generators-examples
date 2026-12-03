import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { EnableAddOnRequestSchema, EnableAddOnResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128EnableAddOnRouter = t.router({
  postXAmzTargetLightsail20161128EnableAddOn: t.procedure
    .input(Schema.toStandardSchemaV1(EnableAddOnRequestSchema))
    .output(Schema.toStandardSchemaV1(EnableAddOnResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
