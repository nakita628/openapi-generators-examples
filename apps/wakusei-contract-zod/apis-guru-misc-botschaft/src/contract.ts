import { oc } from '@orpc/contract'
import * as z from 'zod'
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
      z.object({
        channel: z.string(),
        message: z.string().exactOptional(),
        base64_message: z.string().exactOptional(),
      }),
    )
    .output(z.any()),
  postDiscord: oc
    .route({
      method: 'POST',
      path: '/discord',
      tags: ['discord'],
      summary: 'Discord Post',
      successDescription: 'Successful Response',
    })
    .input(DiscordMessageRequestSchema)
    .output(z.any()),
  getSlack: oc
    .route({
      method: 'GET',
      path: '/slack',
      tags: ['slack'],
      summary: 'Slack Get',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        channel: z.string(),
        message: z.string().exactOptional(),
        base64_message: z.string().exactOptional(),
      }),
    )
    .output(z.any()),
  postSlack: oc
    .route({
      method: 'POST',
      path: '/slack',
      tags: ['slack'],
      summary: 'Slack Post',
      successDescription: 'Successful Response',
    })
    .input(SlackMessageRequestSchema)
    .output(z.any()),
  getSns: oc
    .route({
      method: 'GET',
      path: '/sns',
      tags: ['sns'],
      summary: 'Sns Get',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({ message: z.string().exactOptional(), base64_message: z.string().exactOptional() }),
    )
    .output(z.any()),
  postSns: oc
    .route({
      method: 'POST',
      path: '/sns',
      tags: ['sns'],
      summary: 'Sns Post',
      successDescription: 'Successful Response',
    })
    .input(SnsMessageRequestSchema)
    .output(z.any()),
  getTopicTopicName: oc
    .route({
      method: 'GET',
      path: '/topic/{topic_name}',
      summary: 'Topic',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        topic_name: z.string(),
        message: z.string().exactOptional(),
        base64_message: z.string().exactOptional(),
      }),
    )
    .output(z.any()),
  getTwilio: oc
    .route({
      method: 'GET',
      path: '/twilio',
      tags: ['twilio'],
      summary: 'Twilio Message Get',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        to: z.string(),
        message: z.string().exactOptional(),
        base64_message: z.string().exactOptional(),
      }),
    )
    .output(z.any()),
  postTwilio: oc
    .route({
      method: 'POST',
      path: '/twilio',
      tags: ['twilio'],
      summary: 'Twilio Message Post',
      successDescription: 'Successful Response',
    })
    .input(TwilioMessageRequestSchema)
    .output(z.any()),
}
