import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateGeoMatchSetRequestSchema, CreateGeoMatchSetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824CreateGeoMatchSetRouter = t.router({
  postXAmzTargetAWSWAF20150824CreateGeoMatchSet: t.procedure
    .input(Schema.toStandardSchemaV1(CreateGeoMatchSetRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateGeoMatchSetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
