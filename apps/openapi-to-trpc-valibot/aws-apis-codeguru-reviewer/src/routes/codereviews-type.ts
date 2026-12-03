import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  JobStateSchema,
  ListCodeReviewsResponseSchema,
  NameSchema,
  ProviderTypeSchema,
} from '../components'

const t = initTRPC.create()

export const codereviewsTypeRouter = t.router({
  getCodereviewsType: t.procedure
    .input(
      v.object({
        ProviderTypes: v.optional(
          v.pipe(v.array(ProviderTypeSchema), v.minLength(1), v.maxLength(3)),
        ),
        States: v.optional(v.pipe(v.array(JobStateSchema), v.minLength(1), v.maxLength(3))),
        RepositoryNames: v.optional(v.pipe(v.array(NameSchema), v.minLength(1), v.maxLength(100))),
        Type: v.picklist(['PullRequest', 'RepositoryAnalysis']),
        MaxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
        NextToken: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048))),
      }),
    )
    .output(ListCodeReviewsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
