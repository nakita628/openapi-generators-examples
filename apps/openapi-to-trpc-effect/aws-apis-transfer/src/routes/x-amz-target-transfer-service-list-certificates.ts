import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListCertificatesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTransferServiceListCertificatesRouter = t.router({
  postXAmzTargetTransferServiceListCertificates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListCertificatesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
