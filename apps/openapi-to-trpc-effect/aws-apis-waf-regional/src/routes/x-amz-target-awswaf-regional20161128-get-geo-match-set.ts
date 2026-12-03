import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetGeoMatchSetRequestSchema, GetGeoMatchSetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128GetGeoMatchSetRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128GetGeoMatchSet: t.procedure
    .input(Schema.toStandardSchemaV1(GetGeoMatchSetRequestSchema))
    .output(Schema.toStandardSchemaV1(GetGeoMatchSetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
