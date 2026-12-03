import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListSkillsStoreCategoriesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessListSkillsStoreCategoriesRouter = t.router({
  postXAmzTargetAlexaForBusinessListSkillsStoreCategories: t.procedure
    .input(v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })))
    .output(ListSkillsStoreCategoriesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
