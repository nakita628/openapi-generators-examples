import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListCompatibleImagesResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSIESnowballJobManagementServiceListCompatibleImagesRouter = t.router({
  postXAmzTargetAWSIESnowballJobManagementServiceListCompatibleImages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListCompatibleImagesResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
