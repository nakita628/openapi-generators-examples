import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  ConfigSchema,
  DiscordMessageRequestSchema,
  SlackMessageRequestSchema,
  SnsMessageRequestSchema,
  TwilioMessageRequestSchema,
} from './components'

export const contract = {
  getConfig: oc
    .route({
      method: 'GET',
      path: '/config',
      summary: 'Config',
      successDescription: 'Successful Response',
    })
    .output(ConfigSchema),
  getDiscord: oc
    .route({
      method: 'GET',
      path: '/discord',
      tags: ['discord'],
      summary: 'Discord Get',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        channel: v.string(),
        message: v.optional(v.string()),
        base64_message: v.optional(v.string()),
      }),
    )
    .output(v.any()),
  postDiscord: oc
    .route({
      method: 'POST',
      path: '/discord',
      tags: ['discord'],
      summary: 'Discord Post',
      successDescription: 'Successful Response',
    })
    .input(DiscordMessageRequestSchema)
    .output(v.any()),
  getSlack: oc
    .route({
      method: 'GET',
      path: '/slack',
      tags: ['slack'],
      summary: 'Slack Get',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        channel: v.string(),
        message: v.optional(v.string()),
        base64_message: v.optional(v.string()),
      }),
    )
    .output(v.any()),
  postSlack: oc
    .route({
      method: 'POST',
      path: '/slack',
      tags: ['slack'],
      summary: 'Slack Post',
      successDescription: 'Successful Response',
    })
    .input(SlackMessageRequestSchema)
    .output(v.any()),
  getSns: oc
    .route({
      method: 'GET',
      path: '/sns',
      tags: ['sns'],
      summary: 'Sns Get',
      successDescription: 'Successful Response',
    })
    .input(v.object({ message: v.optional(v.string()), base64_message: v.optional(v.string()) }))
    .output(v.any()),
  postSns: oc
    .route({
      method: 'POST',
      path: '/sns',
      tags: ['sns'],
      summary: 'Sns Post',
      successDescription: 'Successful Response',
    })
    .input(SnsMessageRequestSchema)
    .output(v.any()),
  getTopicTopicName: oc
    .route({
      method: 'GET',
      path: '/topic/{topic_name}',
      summary: 'Topic',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        topic_name: v.string(),
        message: v.optional(v.string()),
        base64_message: v.optional(v.string()),
      }),
    )
    .output(v.any()),
  getTwilio: oc
    .route({
      method: 'GET',
      path: '/twilio',
      tags: ['twilio'],
      summary: 'Twilio Message Get',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        to: v.string(),
        message: v.optional(v.string()),
        base64_message: v.optional(v.string()),
      }),
    )
    .output(v.any()),
  postTwilio: oc
    .route({
      method: 'POST',
      path: '/twilio',
      tags: ['twilio'],
      summary: 'Twilio Message Post',
      successDescription: 'Successful Response',
    })
    .input(TwilioMessageRequestSchema)
    .output(v.any()),
}
