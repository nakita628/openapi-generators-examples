import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PostRequestSchema, PredictionResultsSchema } from '../components'

const t = initTRPC.create()

export const communicationRouter = t.router({
  postCommunication: t.procedure
    .input(v.object({ all: v.optional(v.boolean(), false), body: PostRequestSchema }))
    .output(PredictionResultsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
