import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CategoryIdSchema, ListSkillsStoreSkillsByCategoryResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessListSkillsStoreSkillsByCategoryRouter = t.router({
  postXAmzTargetAlexaForBusinessListSkillsStoreSkillsByCategory: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        CategoryId: v.intersect([
          CategoryIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The category ID for which the skills are being retrieved from the skill store.',
            ),
          ),
        ]),
      }),
    )
    .output(ListSkillsStoreSkillsByCategoryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
