import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionListStackSetOperations = os
  .route({
    method: 'GET',
    path: '/#Action=ListStackSetOperations',
    description: 'Returns summary information about operations performed on a stack set.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      StackSetName: v.string(),
      NextToken: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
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
      CallAs: v.optional(v.picklist(['SELF', 'DELEGATED_ADMIN'])),
      Action: v.literal('ListStackSetOperations'),
      Version: v.literal('2010-05-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionListStackSetOperations = os
  .route({
    method: 'POST',
    path: '/#Action=ListStackSetOperations',
    description: 'Returns summary information about operations performed on a stack set.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      Action: v.literal('ListStackSetOperations'),
      Version: v.literal('2010-05-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
