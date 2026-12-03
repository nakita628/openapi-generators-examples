import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ArnSchema,
  EnablementTypeFilterSchema,
  ListSkillsResponseSchema,
  SkillTypeFilterSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessListSkillsRouter = t.router({
  postXAmzTargetAlexaForBusinessListSkills: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          SkillGroupArn: v.intersect([
            ArnSchema,
            v.pipe(
              v.any(),
              v.description('The ARN of the skill group for which to list enabled skills.'),
            ),
          ]),
          EnablementType: v.intersect([
            EnablementTypeFilterSchema,
            v.pipe(
              v.any(),
              v.description("Whether the skill is enabled under the user's account."),
            ),
          ]),
          SkillType: v.intersect([
            SkillTypeFilterSchema,
            v.pipe(
              v.any(),
              v.description('Whether the skill is publicly available or is a private skill.'),
            ),
          ]),
        }),
      ),
    )
    .output(ListSkillsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
