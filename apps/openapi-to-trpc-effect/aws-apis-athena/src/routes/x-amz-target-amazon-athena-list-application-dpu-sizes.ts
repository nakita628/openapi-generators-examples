import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListApplicationDPUSizesOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaListApplicationDPUSizesRouter = t.router({
  postXAmzTargetAmazonAthenaListApplicationDPUSizes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListApplicationDPUSizesOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
