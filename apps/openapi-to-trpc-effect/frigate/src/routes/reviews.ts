import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GenericResponseSchema, ReviewModifyMultipleBodySchema } from '../components'

const t = initTRPC.create()

export const reviewsRouter = t.router({
  postReviewsViewed: t.procedure
    .input(Schema.toStandardSchemaV1(ReviewModifyMultipleBodySchema))
    .output(Schema.toStandardSchemaV1(GenericResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReviewsDelete: t.procedure
    .input(Schema.toStandardSchemaV1(ReviewModifyMultipleBodySchema))
    .output(Schema.toStandardSchemaV1(GenericResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
