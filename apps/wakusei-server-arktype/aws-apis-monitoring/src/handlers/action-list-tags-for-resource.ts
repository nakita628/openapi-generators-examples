import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionListTagsForResource = os
  .route({
    method: 'GET',
    path: '/#Action=ListTagsForResource',
    description:
      'Displays the tags associated with a CloudWatch resource. Currently, alarms and Contributor Insights rules support tagging.',
    successDescription: 'Success',
  })
  .input(
    type({
      ResourceARN: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      Action: type("'ListTagsForResource'"),
      Version: type("'2010-08-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionListTagsForResource = os
  .route({
    method: 'POST',
    path: '/#Action=ListTagsForResource',
    description:
      'Displays the tags associated with a CloudWatch resource. Currently, alarms and Contributor Insights rules support tagging.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'ListTagsForResource'"), Version: type("'2010-08-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
