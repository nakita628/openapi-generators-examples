import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        SkillGroupArn: z
          .intersection(
            ArnSchema,
            z
              .any()
              .meta({
                description: 'The ARN of the skill group for which to list enabled skills.',
              }),
          )
          .exactOptional(),
        EnablementType: z
          .intersection(
            EnablementTypeFilterSchema,
            z.any().meta({ description: "Whether the skill is enabled under the user's account." }),
          )
          .exactOptional(),
        SkillType: z
          .intersection(
            SkillTypeFilterSchema,
            z
              .any()
              .meta({
                description: 'Whether the skill is publicly available or is a private skill.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListSkillsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
