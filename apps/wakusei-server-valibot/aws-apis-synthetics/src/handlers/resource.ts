import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      resourceArn: v.pipe(
        v.string(),
        v.regex(
          /arn:(aws[a-zA-Z-]*)?:synthetics:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1}:\d{12}:canary:[0-9a-z_\-]{1,21}/,
        ),
        v.minCodePoints(1),
        v.maxCodePoints(2048),
      ),
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
    }),
  )
  .output(ListAssociatedGroupsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
