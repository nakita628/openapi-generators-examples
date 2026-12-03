import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        ProviderTypes: z.array(ProviderTypeSchema).min(1).max(3).exactOptional(),
        States: z.array(JobStateSchema).min(1).max(3).exactOptional(),
        RepositoryNames: z.array(NameSchema).min(1).max(100).exactOptional(),
        Type: z.enum(['PullRequest', 'RepositoryAnalysis']),
        MaxResults: z.int().min(1).max(100).exactOptional(),
        NextToken: z.string().min(1).max(2048).exactOptional(),
      }),
    )
    .output(ListCodeReviewsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
