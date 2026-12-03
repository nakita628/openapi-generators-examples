import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionGetTopicAttributes = os
  .route({
    method: 'GET',
    path: '/#Action=GetTopicAttributes',
    description:
      'Returns all of the properties of a topic. Topic properties returned might differ based on the authorization of the user.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      TopicArn: v.string(),
      Action: v.literal('GetTopicAttributes'),
      Version: v.literal('2010-03-31'),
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
  .input(v.object({ Action: v.literal('GetTopicAttributes'), Version: v.literal('2010-03-31') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
