import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TagResponseSchema } from '../components'

const t = initTRPC.create()

export const tagsRouter = t.router({
  getTags: t.procedure.output(z.array(TagResponseSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
