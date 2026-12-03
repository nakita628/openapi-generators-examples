import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
      type({
        channel: type('string'),
        'message?': type('string'),
        'base64_message?': type('string'),
      }),
    )
    .output(type('unknown')),
  postDiscord: oc
    .route({
      method: 'POST',
      path: '/discord',
      tags: ['discord'],
      summary: 'Discord Post',
      successDescription: 'Successful Response',
    })
    .input(DiscordMessageRequestSchema)
    .output(type('unknown')),
  getSlack: oc
    .route({
      method: 'GET',
      path: '/slack',
      tags: ['slack'],
      summary: 'Slack Get',
      successDescription: 'Successful Response',
    })
    .input(
      type({
        channel: type('string'),
        'message?': type('string'),
        'base64_message?': type('string'),
      }),
    )
    .output(type('unknown')),
  postSlack: oc
    .route({
      method: 'POST',
      path: '/slack',
      tags: ['slack'],
      summary: 'Slack Post',
      successDescription: 'Successful Response',
    })
    .input(SlackMessageRequestSchema)
    .output(type('unknown')),
  getSns: oc
    .route({
      method: 'GET',
      path: '/sns',
      tags: ['sns'],
      summary: 'Sns Get',
      successDescription: 'Successful Response',
    })
    .input(type({ 'message?': type('string'), 'base64_message?': type('string') }))
    .output(type('unknown')),
  postSns: oc
    .route({
      method: 'POST',
      path: '/sns',
      tags: ['sns'],
      summary: 'Sns Post',
      successDescription: 'Successful Response',
    })
    .input(SnsMessageRequestSchema)
    .output(type('unknown')),
  getTopicTopicName: oc
    .route({
      method: 'GET',
      path: '/topic/{topic_name}',
      summary: 'Topic',
      successDescription: 'Successful Response',
    })
    .input(
      type({
        topic_name: type('string'),
        'message?': type('string'),
        'base64_message?': type('string'),
      }),
    )
    .output(type('unknown')),
  getTwilio: oc
    .route({
      method: 'GET',
      path: '/twilio',
      tags: ['twilio'],
      summary: 'Twilio Message Get',
      successDescription: 'Successful Response',
    })
    .input(
      type({ to: type('string'), 'message?': type('string'), 'base64_message?': type('string') }),
    )
    .output(type('unknown')),
  postTwilio: oc
    .route({
      method: 'POST',
      path: '/twilio',
      tags: ['twilio'],
      summary: 'Twilio Message Post',
      successDescription: 'Successful Response',
    })
    .input(TwilioMessageRequestSchema)
    .output(type('unknown')),
}
