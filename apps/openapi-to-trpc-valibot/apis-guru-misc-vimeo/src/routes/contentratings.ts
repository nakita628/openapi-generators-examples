import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ContentRatingSchema } from '../components'

const t = initTRPC.create()

export const contentratingsRouter = t.router({
  getContentratings: t.procedure.output(v.array(ContentRatingSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
