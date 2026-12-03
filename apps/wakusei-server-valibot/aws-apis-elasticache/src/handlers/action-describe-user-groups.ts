import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDescribeUserGroups = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeUserGroups',
    description: 'Returns a list of user groups.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      UserGroupId: v.optional(v.string()),
      MaxRecords: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      Marker: v.optional(v.string()),
      Action: v.literal('DescribeUserGroups'),
      Version: v.literal('2015-02-02'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeUserGroups = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeUserGroups',
    description: 'Returns a list of user groups.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxRecords: v.optional(v.string()),
      Marker: v.optional(v.string()),
      Action: v.literal('DescribeUserGroups'),
      Version: v.literal('2015-02-02'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
