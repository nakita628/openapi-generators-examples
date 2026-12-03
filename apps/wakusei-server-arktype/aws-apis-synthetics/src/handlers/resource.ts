import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      resourceArn: type('string')
        .and(
          /arn:(aws[a-zA-Z-]*)?:synthetics:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1}:\d{12}:canary:[0-9a-z_\-]{1,21}/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
    }),
  )
  .output(ListAssociatedGroupsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
