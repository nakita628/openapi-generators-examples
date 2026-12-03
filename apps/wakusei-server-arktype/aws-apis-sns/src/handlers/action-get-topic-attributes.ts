import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionGetTopicAttributes = os
  .route({
    method: 'GET',
    path: '/#Action=GetTopicAttributes',
    description:
      'Returns all of the properties of a topic. Topic properties returned might differ based on the authorization of the user.',
    successDescription: 'Success',
  })
  .input(
    type({
      TopicArn: type('string'),
      Action: type("'GetTopicAttributes'"),
      Version: type("'2010-03-31'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionGetTopicAttributes = os
  .route({
    method: 'POST',
    path: '/#Action=GetTopicAttributes',
    description:
      'Returns all of the properties of a topic. Topic properties returned might differ based on the authorization of the user.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'GetTopicAttributes'"), Version: type("'2010-03-31'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
