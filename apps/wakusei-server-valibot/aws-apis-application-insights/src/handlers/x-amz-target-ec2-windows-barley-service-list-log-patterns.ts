import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ListLogPatternsResponseSchema,
  LogPatternSetNameSchema,
  ResourceGroupNameSchema,
} from '../components'

export const postXAmzTargetEC2WindowsBarleyServiceListLogPatterns = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=EC2WindowsBarleyService.ListLogPatterns',
    description: 'Lists the log patterns in the specific log <code>LogPatternSet</code>.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      ResourceGroupName: v.intersect([
        ResourceGroupNameSchema,
        v.pipe(v.any(), v.description('The name of the resource group.')),
      ]),
      PatternSetName: v.optional(
        v.intersect([
          LogPatternSetNameSchema,
          v.pipe(v.any(), v.description('The name of the log pattern set.')),
        ]),
      ),
    }),
  )
  .output(ListLogPatternsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
