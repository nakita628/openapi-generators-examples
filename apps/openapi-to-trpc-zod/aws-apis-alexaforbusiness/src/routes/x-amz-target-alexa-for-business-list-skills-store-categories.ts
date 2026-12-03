import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListSkillsStoreCategoriesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessListSkillsStoreCategoriesRouter = t.router({
  postXAmzTargetAlexaForBusinessListSkillsStoreCategories: t.procedure
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListSkillsStoreCategoriesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
