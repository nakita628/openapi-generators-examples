import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListAnomalyDetectorsResponseSchema } from '../components'

const t = initTRPC.create()

export const ListAnomalyDetectorsRouter = t.router({
  postListAnomalyDetectors: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListAnomalyDetectorsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
