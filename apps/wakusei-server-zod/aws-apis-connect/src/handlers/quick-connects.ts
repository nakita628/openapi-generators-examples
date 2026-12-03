import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      InstanceId: z.string().min(1).max(100),
      nextToken: z.string().exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .exactOptional(),
      QuickConnectTypes: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(QuickConnectTypeSchema).max(3),
        )
        .exactOptional(),
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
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
    z.object({
      InstanceId: z.string().min(1).max(100),
      Name: z.string().min(1).max(127).meta({ description: 'The name of the quick connect.' }),
      Description: z
        .string()
        .min(1)
        .max(250)
        .meta({ description: 'The description of the quick connect.' })
        .exactOptional(),
      QuickConnectConfig: z
        .object({
          QuickConnectType: z
            .intersection(
              QuickConnectTypeSchema,
              z
                .any()
                .meta({
                  description:
                    'The type of quick connect. In the Amazon Connect console, when you create a quick connect, you are prompted to assign one of the following types: Agent (USER), External (PHONE_NUMBER), or Queue (QUEUE). ',
                }),
            )
            .exactOptional(),
          UserConfig: z
            .intersection(
              UserQuickConnectConfigSchema,
              z
                .any()
                .meta({
                  description:
                    'The user configuration. This is required only if QuickConnectType is USER.',
                }),
            )
            .exactOptional(),
          QueueConfig: z
            .intersection(
              QueueQuickConnectConfigSchema,
              z
                .any()
                .meta({
                  description:
                    'The queue configuration. This is required only if QuickConnectType is QUEUE.',
                }),
            )
            .exactOptional(),
          PhoneConfig: z
            .intersection(
              PhoneNumberQuickConnectConfigSchema,
              z
                .any()
                .meta({
                  description:
                    'The phone configuration. This is required only if QuickConnectType is PHONE_NUMBER.',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'Contains configuration settings for a quick connect.' }),
      Tags: z
        .record(z.string(), TagValueSchema)
        .meta({
          description:
            'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
        })
        .exactOptional(),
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
  .input(z.object({ InstanceId: z.string().min(1).max(100), QuickConnectId: z.string() }))
  .output(DescribeQuickConnectResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteQuickConnectsInstanceIdQuickConnectId = os
  .route({
    method: 'DELETE',
    path: '/quick-connects/{InstanceId}/{QuickConnectId}',
    description: 'Deletes a quick connect.',
    successDescription: 'Success',
  })
  .input(z.object({ InstanceId: z.string().min(1).max(100), QuickConnectId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postQuickConnectsInstanceIdQuickConnectIdConfig = os
  .route({
    method: 'POST',
    path: '/quick-connects/{InstanceId}/{QuickConnectId}/config',
    description: 'Updates the configuration settings for the specified quick connect.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      InstanceId: z.string().min(1).max(100),
      QuickConnectId: z.string(),
      QuickConnectConfig: z
        .object({
          QuickConnectType: z
            .intersection(
              QuickConnectTypeSchema,
              z
                .any()
                .meta({
                  description:
                    'The type of quick connect. In the Amazon Connect console, when you create a quick connect, you are prompted to assign one of the following types: Agent (USER), External (PHONE_NUMBER), or Queue (QUEUE). ',
                }),
            )
            .exactOptional(),
          UserConfig: z
            .intersection(
              UserQuickConnectConfigSchema,
              z
                .any()
                .meta({
                  description:
                    'The user configuration. This is required only if QuickConnectType is USER.',
                }),
            )
            .exactOptional(),
          QueueConfig: z
            .intersection(
              QueueQuickConnectConfigSchema,
              z
                .any()
                .meta({
                  description:
                    'The queue configuration. This is required only if QuickConnectType is QUEUE.',
                }),
            )
            .exactOptional(),
          PhoneConfig: z
            .intersection(
              PhoneNumberQuickConnectConfigSchema,
              z
                .any()
                .meta({
                  description:
                    'The phone configuration. This is required only if QuickConnectType is PHONE_NUMBER.',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'Contains configuration settings for a quick connect.' }),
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
    z.object({
      InstanceId: z.string().min(1).max(100),
      QuickConnectId: z.string(),
      Name: z
        .string()
        .min(1)
        .max(127)
        .meta({ description: 'The name of the quick connect.' })
        .exactOptional(),
      Description: z
        .string()
        .min(0)
        .max(250)
        .meta({ description: 'The description of the quick connect.' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
