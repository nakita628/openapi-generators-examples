import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TagResponseSchema } from '../components'

const t = initTRPC.create()

export const tagsRouter = t.router({
  getTags: t.procedure.output(v.array(TagResponseSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
