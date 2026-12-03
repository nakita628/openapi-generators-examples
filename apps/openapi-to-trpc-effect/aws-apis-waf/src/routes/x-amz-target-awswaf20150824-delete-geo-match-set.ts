import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteGeoMatchSetRequestSchema, DeleteGeoMatchSetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824DeleteGeoMatchSetRouter = t.router({
  postXAmzTargetAWSWAF20150824DeleteGeoMatchSet: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteGeoMatchSetRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteGeoMatchSetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
