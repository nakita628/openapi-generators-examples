import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateGeoMatchSetRequestSchema, UpdateGeoMatchSetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128UpdateGeoMatchSetRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128UpdateGeoMatchSet: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateGeoMatchSetRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateGeoMatchSetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
