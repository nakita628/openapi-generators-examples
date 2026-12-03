import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const quickConnectsRouter = t.router({
  getQuickConnectsInstanceId: t.procedure
    .input(
      v.object({
        InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        nextToken: v.optional(v.string()),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000))),
        QuickConnectTypes: v.optional(v.pipe(v.array(QuickConnectTypeSchema), v.maxLength(3))),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListQuickConnectsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putQuickConnectsInstanceId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQuickConnectsInstanceIdQuickConnectId: t.procedure
    .input(
      v.object({
        InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        QuickConnectId: v.string(),
      }),
    )
    .output(DescribeQuickConnectResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteQuickConnectsInstanceIdQuickConnectId: t.procedure
    .input(
      v.object({
        InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        QuickConnectId: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuickConnectsInstanceIdQuickConnectIdConfig: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuickConnectsInstanceIdQuickConnectIdName: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
