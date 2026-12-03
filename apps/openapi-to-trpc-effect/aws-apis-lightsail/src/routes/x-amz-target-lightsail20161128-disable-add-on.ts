import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DisableAddOnRequestSchema, DisableAddOnResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128DisableAddOnRouter = t.router({
  postXAmzTargetLightsail20161128DisableAddOn: t.procedure
    .input(Schema.toStandardSchemaV1(DisableAddOnRequestSchema))
    .output(Schema.toStandardSchemaV1(DisableAddOnResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
