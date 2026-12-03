import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      nextToken: v.optional(v.string()),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(1000),
        ),
      ),
      QuickConnectTypes: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(QuickConnectTypeSchema),
          v.maxLength(3),
        ),
      ),
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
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
    v.object({
      InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      Name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(127)),
        v.description('The name of the quick connect.'),
      ),
      Description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(250)),
          v.description('The description of the quick connect.'),
        ),
      ),
      QuickConnectConfig: v.pipe(
        v.partial(
          v.object({
            QuickConnectType: v.intersect([
              QuickConnectTypeSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The type of quick connect. In the Amazon Connect console, when you create a quick connect, you are prompted to assign one of the following types: Agent (USER), External (PHONE_NUMBER), or Queue (QUEUE). ',
                ),
              ),
            ]),
            UserConfig: v.intersect([
              UserQuickConnectConfigSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The user configuration. This is required only if QuickConnectType is USER.',
                ),
              ),
            ]),
            QueueConfig: v.intersect([
              QueueQuickConnectConfigSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The queue configuration. This is required only if QuickConnectType is QUEUE.',
                ),
              ),
            ]),
            PhoneConfig: v.intersect([
              PhoneNumberQuickConnectConfigSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The phone configuration. This is required only if QuickConnectType is PHONE_NUMBER.',
                ),
              ),
            ]),
          }),
        ),
        v.description('Contains configuration settings for a quick connect.'),
      ),
      Tags: v.optional(
        v.pipe(
          v.record(v.string(), TagValueSchema),
          v.description(
            'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
          ),
        ),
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
    v.object({
      InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      QuickConnectId: v.string(),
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
    v.object({
      InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      QuickConnectId: v.string(),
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
    v.object({
      InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      QuickConnectId: v.string(),
      QuickConnectConfig: v.pipe(
        v.partial(
          v.object({
            QuickConnectType: v.intersect([
              QuickConnectTypeSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The type of quick connect. In the Amazon Connect console, when you create a quick connect, you are prompted to assign one of the following types: Agent (USER), External (PHONE_NUMBER), or Queue (QUEUE). ',
                ),
              ),
            ]),
            UserConfig: v.intersect([
              UserQuickConnectConfigSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The user configuration. This is required only if QuickConnectType is USER.',
                ),
              ),
            ]),
            QueueConfig: v.intersect([
              QueueQuickConnectConfigSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The queue configuration. This is required only if QuickConnectType is QUEUE.',
                ),
              ),
            ]),
            PhoneConfig: v.intersect([
              PhoneNumberQuickConnectConfigSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The phone configuration. This is required only if QuickConnectType is PHONE_NUMBER.',
                ),
              ),
            ]),
          }),
        ),
        v.description('Contains configuration settings for a quick connect.'),
      ),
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
    v.object({
      InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      QuickConnectId: v.string(),
      Name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(127)),
          v.description('The name of the quick connect.'),
        ),
      ),
      Description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(250)),
          v.description('The description of the quick connect.'),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
