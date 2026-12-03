import { os } from '@orpc/server'
import * as v from 'valibot'
import { StackInstanceFilterSchema } from '../components'

export const getActionListStackInstances = os
  .route({
    method: 'GET',
    path: '/#Action=ListStackInstances',
    description:
      'Returns summary information about stack instances that are associated with the specified stack set. You can filter for stack instances that are associated with a specific Amazon Web Services account name or Region, or that have a specific status.',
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
      Filters: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(StackInstanceFilterSchema),
          v.maxLength(3),
        ),
      ),
      StackInstanceAccount: v.optional(v.pipe(v.string(), v.regex(/^[0-9]{12}$/))),
      StackInstanceRegion: v.optional(v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]{1,128}$/))),
      CallAs: v.optional(v.picklist(['SELF', 'DELEGATED_ADMIN'])),
      Action: v.literal('ListStackInstances'),
      Version: v.literal('2010-05-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionListStackInstances = os
  .route({
    method: 'POST',
    path: '/#Action=ListStackInstances',
    description:
      'Returns summary information about stack instances that are associated with the specified stack set. You can filter for stack instances that are associated with a specific Amazon Web Services account name or Region, or that have a specific status.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      Action: v.literal('ListStackInstances'),
      Version: v.literal('2010-05-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
