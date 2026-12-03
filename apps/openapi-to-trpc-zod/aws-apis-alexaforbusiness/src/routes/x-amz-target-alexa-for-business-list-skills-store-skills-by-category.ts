import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CategoryIdSchema, ListSkillsStoreSkillsByCategoryResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessListSkillsStoreSkillsByCategoryRouter = t.router({
  postXAmzTargetAlexaForBusinessListSkillsStoreSkillsByCategory: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        CategoryId: z.intersection(
          CategoryIdSchema,
          z
            .any()
            .meta({
              description:
                'The category ID for which the skills are being retrieved from the skill store.',
            }),
        ),
      }),
    )
    .output(ListSkillsStoreSkillsByCategoryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
