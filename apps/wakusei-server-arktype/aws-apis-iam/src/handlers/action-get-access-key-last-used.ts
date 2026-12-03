import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionGetAccessKeyLastUsed = os
  .route({
    method: 'GET',
    path: '/#Action=GetAccessKeyLastUsed',
    description:
      'Retrieves information about when the specified access key was last used. The information includes the date and time of last use, along with the Amazon Web Services service and Region that were specified in the last request made with that key.',
    successDescription: 'Success',
  })
  .input(
    type({
      AccessKeyId: type('string')
        .and(/[\w]+/)
        .narrow((data, ctx) => [...data].length >= 16 || ctx.mustBe('at least 16 characters'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      Action: type("'GetAccessKeyLastUsed'"),
      Version: type("'2010-05-08'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionGetAccessKeyLastUsed = os
  .route({
    method: 'POST',
    path: '/#Action=GetAccessKeyLastUsed',
    description:
      'Retrieves information about when the specified access key was last used. The information includes the date and time of last use, along with the Amazon Web Services service and Region that were specified in the last request made with that key.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'GetAccessKeyLastUsed'"), Version: type("'2010-05-08'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
