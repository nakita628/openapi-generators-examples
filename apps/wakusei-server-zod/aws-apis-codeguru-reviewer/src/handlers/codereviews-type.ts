import { os } from '@orpc/server'
import * as z from 'zod'
import {
  JobStateSchema,
  ListCodeReviewsResponseSchema,
  NameSchema,
  ProviderTypeSchema,
} from '../components'

export const getCodereviewsType = os
  .route({
    method: 'GET',
    path: '/codereviews#Type',
    description: 'Lists all the code reviews that the customer has created in the past 90 days.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ProviderTypes: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(ProviderTypeSchema).min(1).max(3),
        )
        .exactOptional(),
      States: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(JobStateSchema).min(1).max(3),
        )
        .exactOptional(),
      RepositoryNames: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(NameSchema).min(1).max(100),
        )
        .exactOptional(),
      Type: z.enum(['PullRequest', 'RepositoryAnalysis']),
      MaxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      NextToken: z.string().min(1).max(2048).exactOptional(),
    }),
  )
  .output(ListCodeReviewsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
