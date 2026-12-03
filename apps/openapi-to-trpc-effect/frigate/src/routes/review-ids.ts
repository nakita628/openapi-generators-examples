import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ReviewSegmentResponseSchema } from '../components'

const t = initTRPC.create()

export const reviewIdsRouter = t.router({
  getReviewIds: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ids: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(ReviewSegmentResponseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
