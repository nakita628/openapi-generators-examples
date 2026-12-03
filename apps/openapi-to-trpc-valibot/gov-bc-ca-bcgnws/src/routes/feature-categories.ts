import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const featureCategoriesRouter = t.router({
  getFeatureCategories: t.procedure
    .input(v.object({ outputFormat: v.optional(v.picklist(['json', 'xml']), 'json') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
