import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      ProviderTypes: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(ProviderTypeSchema),
          v.minLength(1),
          v.maxLength(3),
        ),
      ),
      States: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(JobStateSchema),
          v.minLength(1),
          v.maxLength(3),
        ),
      ),
      RepositoryNames: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(NameSchema),
          v.minLength(1),
          v.maxLength(100),
        ),
      ),
      Type: v.picklist(['PullRequest', 'RepositoryAnalysis']),
      MaxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
      ),
      NextToken: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048))),
    }),
  )
  .output(ListCodeReviewsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
