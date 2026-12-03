import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      ResourceGroupName: z.intersection(
        ResourceGroupNameSchema,
        z.any().meta({ description: 'The name of the resource group.' }),
      ),
      PatternSetName: z
        .intersection(
          LogPatternSetNameSchema,
          z.any().meta({ description: 'The name of the log pattern set.' }),
        )
        .exactOptional(),
    }),
  )
  .output(ListLogPatternsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
