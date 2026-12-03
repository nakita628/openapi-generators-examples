import { os } from '@orpc/server'
import * as z from 'zod'
import { ListAssociatedGroupsResponseSchema } from '../components'

export const postResourceResourceArnGroups = os
  .route({
    method: 'POST',
    path: '/resource/{resourceArn}/groups',
    description:
      'Returns a list of the groups that the specified canary is associated with. The canary that you specify must be in the current Region.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      resourceArn: z
        .string()
        .regex(
          /arn:(aws[a-zA-Z-]*)?:synthetics:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1}:\d{12}:canary:[0-9a-z_\-]{1,21}/,
        )
        .min(1)
        .max(2048),
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
  )
  .output(ListAssociatedGroupsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
