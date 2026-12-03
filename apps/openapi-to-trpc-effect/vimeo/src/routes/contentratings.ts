import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ContentRatingSchema } from '../components'

const t = initTRPC.create()

export const contentratingsRouter = t.router({
  getContentratings: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(ContentRatingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
