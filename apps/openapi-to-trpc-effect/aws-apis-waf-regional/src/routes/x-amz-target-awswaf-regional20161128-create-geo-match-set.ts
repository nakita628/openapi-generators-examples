import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateGeoMatchSetRequestSchema, CreateGeoMatchSetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128CreateGeoMatchSetRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128CreateGeoMatchSet: t.procedure
    .input(Schema.toStandardSchemaV1(CreateGeoMatchSetRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateGeoMatchSetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
