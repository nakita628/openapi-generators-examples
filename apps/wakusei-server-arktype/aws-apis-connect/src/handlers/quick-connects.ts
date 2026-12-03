import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CreateQuickConnectResponseSchema,
  DescribeQuickConnectResponseSchema,
  ListQuickConnectsResponseSchema,
  PhoneNumberQuickConnectConfigSchema,
  QueueQuickConnectConfigSchema,
  QuickConnectTypeSchema,
  TagValueSchema,
  UserQuickConnectConfigSchema,
} from '../components'

export const getQuickConnectsInstanceId = os
  .route({
    method: 'GET',
    path: '/quick-connects/{InstanceId}',
    description:
      'Provides information about the quick connects for the specified Amazon Connect instance. ',
    successDescription: 'Success',
  })
  .input(
    type({
      InstanceId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'nextToken?': type('string'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'QuickConnectTypes?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(QuickConnectTypeSchema).array()).and(type('unknown[] <= 3')),
      ),
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
    }),
  )
  .output(ListQuickConnectsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putQuickConnectsInstanceId = os
  .route({
    method: 'PUT',
    path: '/quick-connects/{InstanceId}',
    description: 'Creates a quick connect for the specified Amazon Connect instance.',
    successDescription: 'Success',
  })
  .input(
    type({
      InstanceId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      Name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 127 || ctx.mustBe('at most 127 characters'))
        .describe('The name of the quick connect.'),
      'Description?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))
        .describe('The description of the quick connect.'),
      QuickConnectConfig: type({
        'QuickConnectType?': type(QuickConnectTypeSchema).and(
          type('unknown').describe(
            'The type of quick connect. In the Amazon Connect console, when you create a quick connect, you are prompted to assign one of the following types: Agent (USER), External (PHONE_NUMBER), or Queue (QUEUE). ',
          ),
        ),
        'UserConfig?': type(UserQuickConnectConfigSchema).and(
          type('unknown').describe(
            'The user configuration. This is required only if QuickConnectType is USER.',
          ),
        ),
        'QueueConfig?': type(QueueQuickConnectConfigSchema).and(
          type('unknown').describe(
            'The queue configuration. This is required only if QuickConnectType is QUEUE.',
          ),
        ),
        'PhoneConfig?': type(PhoneNumberQuickConnectConfigSchema).and(
          type('unknown').describe(
            'The phone configuration. This is required only if QuickConnectType is PHONE_NUMBER.',
          ),
        ),
      }).describe('Contains configuration settings for a quick connect.'),
      'Tags?': type({ '[string]': TagValueSchema }).describe(
        'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
      ),
    }),
  )
  .output(CreateQuickConnectResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getQuickConnectsInstanceIdQuickConnectId = os
  .route({
    method: 'GET',
    path: '/quick-connects/{InstanceId}/{QuickConnectId}',
    description: 'Describes the quick connect.',
    successDescription: 'Success',
  })
  .input(
    type({
      InstanceId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      QuickConnectId: type('string'),
    }),
  )
  .output(DescribeQuickConnectResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteQuickConnectsInstanceIdQuickConnectId = os
  .route({
    method: 'DELETE',
    path: '/quick-connects/{InstanceId}/{QuickConnectId}',
    description: 'Deletes a quick connect.',
    successDescription: 'Success',
  })
  .input(
    type({
      InstanceId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      QuickConnectId: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postQuickConnectsInstanceIdQuickConnectIdConfig = os
  .route({
    method: 'POST',
    path: '/quick-connects/{InstanceId}/{QuickConnectId}/config',
    description: 'Updates the configuration settings for the specified quick connect.',
    successDescription: 'Success',
  })
  .input(
    type({
      InstanceId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      QuickConnectId: type('string'),
      QuickConnectConfig: type({
        'QuickConnectType?': type(QuickConnectTypeSchema).and(
          type('unknown').describe(
            'The type of quick connect. In the Amazon Connect console, when you create a quick connect, you are prompted to assign one of the following types: Agent (USER), External (PHONE_NUMBER), or Queue (QUEUE). ',
          ),
        ),
        'UserConfig?': type(UserQuickConnectConfigSchema).and(
          type('unknown').describe(
            'The user configuration. This is required only if QuickConnectType is USER.',
          ),
        ),
        'QueueConfig?': type(QueueQuickConnectConfigSchema).and(
          type('unknown').describe(
            'The queue configuration. This is required only if QuickConnectType is QUEUE.',
          ),
        ),
        'PhoneConfig?': type(PhoneNumberQuickConnectConfigSchema).and(
          type('unknown').describe(
            'The phone configuration. This is required only if QuickConnectType is PHONE_NUMBER.',
          ),
        ),
      }).describe('Contains configuration settings for a quick connect.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postQuickConnectsInstanceIdQuickConnectIdName = os
  .route({
    method: 'POST',
    path: '/quick-connects/{InstanceId}/{QuickConnectId}/name',
    description:
      'Updates the name and description of a quick connect. The request accepts the following data in JSON format. At least <code>Name</code> or <code>Description</code> must be provided.',
    successDescription: 'Success',
  })
  .input(
    type({
      InstanceId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      QuickConnectId: type('string'),
      'Name?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 127 || ctx.mustBe('at most 127 characters'))
        .describe('The name of the quick connect.'),
      'Description?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))
        .describe('The description of the quick connect.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
