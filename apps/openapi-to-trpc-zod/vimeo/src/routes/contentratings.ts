import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ContentRatingSchema } from '../components'

const t = initTRPC.create()

export const contentratingsRouter = t.router({
  getContentratings: t.procedure.output(z.array(ContentRatingSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
