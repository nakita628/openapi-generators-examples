import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ContactFlowIdSchema,
  CreateQueueResponseSchema,
  DescribeQueueResponseSchema,
  ListQueueQuickConnectsResponseSchema,
  OutboundCallerIdNameSchema,
  PhoneNumberIdSchema,
  QuickConnectIdSchema,
  TagValueSchema,
} from '../components'

const t = initTRPC.create()

export const queuesRouter = t.router({
  postQueuesInstanceIdQueueIdAssociateQuickConnects: t.procedure
    .input(
      v.object({
        InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        QueueId: v.string(),
        QuickConnectIds: v.pipe(
          v.pipe(v.array(QuickConnectIdSchema), v.minLength(1), v.maxLength(50)),
          v.description('The quick connects to associate with this queue.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putQueuesInstanceId: t.procedure
    .input(
      v.object({
        InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        Name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(127)),
          v.description('The name of the queue.'),
        ),
        Description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(250)),
            v.description('The description of the queue.'),
          ),
        ),
        OutboundCallerConfig: v.optional(
          v.pipe(
            v.partial(
              v.object({
                OutboundCallerIdName: v.intersect([
                  OutboundCallerIdNameSchema,
                  v.pipe(v.any(), v.description('The caller ID name.')),
                ]),
                OutboundCallerIdNumberId: v.intersect([
                  PhoneNumberIdSchema,
                  v.pipe(v.any(), v.description('The caller ID number.')),
                ]),
                OutboundFlowId: v.intersect([
                  ContactFlowIdSchema,
                  v.pipe(
                    v.any(),
                    v.description('The outbound whisper flow to be used during an outbound call.'),
                  ),
                ]),
              }),
            ),
            v.description('The outbound caller ID name, number, and outbound whisper flow.'),
          ),
        ),
        HoursOfOperationId: v.pipe(
          v.string(),
          v.description('The identifier for the hours of operation.'),
        ),
        MaxContacts: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0)),
            v.description(
              'The maximum number of contacts that can be in the queue before it is considered full.',
            ),
          ),
        ),
        QuickConnectIds: v.optional(
          v.pipe(
            v.pipe(v.array(QuickConnectIdSchema), v.minLength(1), v.maxLength(50)),
            v.description('The quick connects available to agents who are working the queue.'),
          ),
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
    .output(CreateQueueResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQueuesInstanceIdQueueId: t.procedure
    .input(
      v.object({
        InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        QueueId: v.string(),
      }),
    )
    .output(DescribeQueueResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQueuesInstanceIdQueueIdDisassociateQuickConnects: t.procedure
    .input(
      v.object({
        InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        QueueId: v.string(),
        QuickConnectIds: v.pipe(
          v.pipe(v.array(QuickConnectIdSchema), v.minLength(1), v.maxLength(50)),
          v.description('The quick connects to disassociate from the queue.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQueuesInstanceIdQueueIdQuickConnects: t.procedure
    .input(
      v.object({
        InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        QueueId: v.string(),
        nextToken: v.optional(v.string()),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListQueueQuickConnectsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQueuesInstanceIdQueueIdHoursOfOperation: t.procedure
    .input(
      v.object({
        InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        QueueId: v.string(),
        HoursOfOperationId: v.pipe(
          v.string(),
          v.description('The identifier for the hours of operation.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQueuesInstanceIdQueueIdMaxContacts: t.procedure
    .input(
      v.object({
        InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        QueueId: v.string(),
        MaxContacts: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0)),
            v.description(
              'The maximum number of contacts that can be in the queue before it is considered full.',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQueuesInstanceIdQueueIdName: t.procedure
    .input(
      v.object({
        InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        QueueId: v.string(),
        Name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(127)),
            v.description('The name of the queue.'),
          ),
        ),
        Description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(250)),
            v.description('The description of the queue.'),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQueuesInstanceIdQueueIdOutboundCallerConfig: t.procedure
    .input(
      v.object({
        InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        QueueId: v.string(),
        OutboundCallerConfig: v.pipe(
          v.partial(
            v.object({
              OutboundCallerIdName: v.intersect([
                OutboundCallerIdNameSchema,
                v.pipe(v.any(), v.description('The caller ID name.')),
              ]),
              OutboundCallerIdNumberId: v.intersect([
                PhoneNumberIdSchema,
                v.pipe(v.any(), v.description('The caller ID number.')),
              ]),
              OutboundFlowId: v.intersect([
                ContactFlowIdSchema,
                v.pipe(
                  v.any(),
                  v.description('The outbound whisper flow to be used during an outbound call.'),
                ),
              ]),
            }),
          ),
          v.description('The outbound caller ID name, number, and outbound whisper flow.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQueuesInstanceIdQueueIdStatus: t.procedure
    .input(
      v.object({
        InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        QueueId: v.string(),
        Status: v.pipe(
          v.picklist(['ENABLED', 'DISABLED']),
          v.description('The status of the queue.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
