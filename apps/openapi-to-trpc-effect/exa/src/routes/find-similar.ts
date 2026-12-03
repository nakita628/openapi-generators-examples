import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { FindSimilarRequestSchema, FindSimilarResponseSchema } from '../components'

const t = initTRPC.create()

export const findSimilarRouter = t.router({
  postFindSimilar: t.procedure
    .input(Schema.toStandardSchemaV1(FindSimilarRequestSchema))
    .output(Schema.toStandardSchemaV1(FindSimilarResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
