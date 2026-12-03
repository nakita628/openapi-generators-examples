import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PostRequestSchema, PredictionResultsSchema } from '../components'

const t = initTRPC.create()

export const communicationRouter = t.router({
  postCommunication: t.procedure
    .input(z.object({ all: z.boolean().default(false).exactOptional(), body: PostRequestSchema }))
    .output(PredictionResultsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
