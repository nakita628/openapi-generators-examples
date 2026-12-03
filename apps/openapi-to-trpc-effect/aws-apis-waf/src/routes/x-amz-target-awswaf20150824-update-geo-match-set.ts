import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateGeoMatchSetRequestSchema, UpdateGeoMatchSetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824UpdateGeoMatchSetRouter = t.router({
  postXAmzTargetAWSWAF20150824UpdateGeoMatchSet: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateGeoMatchSetRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateGeoMatchSetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
