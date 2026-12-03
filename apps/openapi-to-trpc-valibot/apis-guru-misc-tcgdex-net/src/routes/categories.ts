import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { StringEndpointSchema } from '../components'

const t = initTRPC.create()

export const categoriesRouter = t.router({
  getCategories: t.procedure.output(v.array(v.string())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCategoriesCategory: t.procedure
    .input(v.object({ category: v.string() }))
    .output(StringEndpointSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
