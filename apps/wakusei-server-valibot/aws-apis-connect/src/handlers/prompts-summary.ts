import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListPromptsResponseSchema } from '../components'

export const getPromptsSummaryInstanceId = os
  .route({
    method: 'GET',
    path: '/prompts-summary/{InstanceId}',
    description:
      'Provides information about the prompts for the specified Amazon Connect instance.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      nextToken: v.optional(v.string()),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(1000),
        ),
      ),
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
    }),
  )
  .output(ListPromptsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
