import { os } from '@orpc/server'
import * as v from 'valibot'
import { FilterSchema, ImportImageTaskIdSchema } from '../components'

export const getActionDescribeImportImageTasks = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeImportImageTasks',
    description:
      'Displays details about an import virtual machine or import snapshot tasks that are already created.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Filters: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([FilterSchema, v.any()])),
        ),
      ),
      ImportTaskId: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([ImportImageTaskIdSchema, v.any()])),
        ),
      ),
      MaxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      NextToken: v.optional(v.string()),
      Action: v.literal('DescribeImportImageTasks'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeImportImageTasks = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeImportImageTasks',
    description:
      'Displays details about an import virtual machine or import snapshot tasks that are already created.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      Action: v.literal('DescribeImportImageTasks'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
