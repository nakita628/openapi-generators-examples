import { os } from '@orpc/server'
import * as z from 'zod'
import { ListTargetsFilterSchema, ListTargetsResultSchema } from '../components'

export const postListTargets = os
  .route({
    method: 'POST',
    path: '/listTargets',
    description:
      'Returns a list of the notification rule targets for an Amazon Web Services account.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Filters: z
        .array(ListTargetsFilterSchema)
        .meta({
          description:
            '<p>The filters to use to return information by service or resource type. Valid filters include target type, target address, and target status.</p> <note> <p>A filter with the same name can appear more than once when used with OR statements. Filters with different names should be applied with AND statements.</p> </note>',
        })
        .exactOptional(),
    }),
  )
  .output(ListTargetsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
