import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetGeoMatchSetRequestSchema, GetGeoMatchSetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824GetGeoMatchSetRouter = t.router({
  postXAmzTargetAWSWAF20150824GetGeoMatchSet: t.procedure
    .input(Schema.toStandardSchemaV1(GetGeoMatchSetRequestSchema))
    .output(Schema.toStandardSchemaV1(GetGeoMatchSetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
