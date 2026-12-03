import { os } from '@orpc/server'
import * as v from 'valibot'
import { OperationResultFilterSchema } from '../components'

export const getActionListStackSetOperationResults = os
  .route({
    method: 'GET',
    path: '/#Action=ListStackSetOperationResults',
    description: 'Returns summary information about the results of a stack set operation.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      StackSetName: v.string(),
      OperationId: v.pipe(
        v.string(),
        v.regex(/[a-zA-Z0-9][-a-zA-Z0-9]*/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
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
      Filters: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(OperationResultFilterSchema),
          v.maxLength(1),
        ),
      ),
      Action: v.literal('ListStackSetOperationResults'),
      Version: v.literal('2010-05-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionListStackSetOperationResults = os
  .route({
    method: 'POST',
    path: '/#Action=ListStackSetOperationResults',
    description: 'Returns summary information about the results of a stack set operation.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      Action: v.literal('ListStackSetOperationResults'),
      Version: v.literal('2010-05-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
