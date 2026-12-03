import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        InstanceId: z.string().min(1).max(100),
        QueueId: z.string(),
        QuickConnectIds: z
          .array(QuickConnectIdSchema)
          .min(1)
          .max(50)
          .meta({ description: 'The quick connects to associate with this queue.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putQueuesInstanceId: t.procedure
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        Name: z.string().min(1).max(127).meta({ description: 'The name of the queue.' }),
        Description: z
          .string()
          .min(1)
          .max(250)
          .meta({ description: 'The description of the queue.' })
          .exactOptional(),
        OutboundCallerConfig: z
          .object({
            OutboundCallerIdName: z
              .intersection(
                OutboundCallerIdNameSchema,
                z.any().meta({ description: 'The caller ID name.' }),
              )
              .exactOptional(),
            OutboundCallerIdNumberId: z
              .intersection(
                PhoneNumberIdSchema,
                z.any().meta({ description: 'The caller ID number.' }),
              )
              .exactOptional(),
            OutboundFlowId: z
              .intersection(
                ContactFlowIdSchema,
                z
                  .any()
                  .meta({
                    description: 'The outbound whisper flow to be used during an outbound call.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The outbound caller ID name, number, and outbound whisper flow.' })
          .exactOptional(),
        HoursOfOperationId: z
          .string()
          .meta({ description: 'The identifier for the hours of operation.' }),
        MaxContacts: z
          .int()
          .min(0)
          .meta({
            description:
              'The maximum number of contacts that can be in the queue before it is considered full.',
          })
          .exactOptional(),
        QuickConnectIds: z
          .array(QuickConnectIdSchema)
          .min(1)
          .max(50)
          .meta({
            description: 'The quick connects available to agents who are working the queue.',
          })
          .exactOptional(),
        Tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
          })
          .exactOptional(),
      }),
    )
    .output(CreateQueueResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQueuesInstanceIdQueueId: t.procedure
    .input(z.object({ InstanceId: z.string().min(1).max(100), QueueId: z.string() }))
    .output(DescribeQueueResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQueuesInstanceIdQueueIdDisassociateQuickConnects: t.procedure
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        QueueId: z.string(),
        QuickConnectIds: z
          .array(QuickConnectIdSchema)
          .min(1)
          .max(50)
          .meta({ description: 'The quick connects to disassociate from the queue.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQueuesInstanceIdQueueIdQuickConnects: t.procedure
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        QueueId: z.string(),
        nextToken: z.string().exactOptional(),
        maxResults: z.int().min(1).max(100).exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListQueueQuickConnectsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQueuesInstanceIdQueueIdHoursOfOperation: t.procedure
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        QueueId: z.string(),
        HoursOfOperationId: z
          .string()
          .meta({ description: 'The identifier for the hours of operation.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQueuesInstanceIdQueueIdMaxContacts: t.procedure
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        QueueId: z.string(),
        MaxContacts: z
          .int()
          .min(0)
          .meta({
            description:
              'The maximum number of contacts that can be in the queue before it is considered full.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQueuesInstanceIdQueueIdName: t.procedure
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        QueueId: z.string(),
        Name: z
          .string()
          .min(1)
          .max(127)
          .meta({ description: 'The name of the queue.' })
          .exactOptional(),
        Description: z
          .string()
          .min(1)
          .max(250)
          .meta({ description: 'The description of the queue.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQueuesInstanceIdQueueIdOutboundCallerConfig: t.procedure
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        QueueId: z.string(),
        OutboundCallerConfig: z
          .object({
            OutboundCallerIdName: z
              .intersection(
                OutboundCallerIdNameSchema,
                z.any().meta({ description: 'The caller ID name.' }),
              )
              .exactOptional(),
            OutboundCallerIdNumberId: z
              .intersection(
                PhoneNumberIdSchema,
                z.any().meta({ description: 'The caller ID number.' }),
              )
              .exactOptional(),
            OutboundFlowId: z
              .intersection(
                ContactFlowIdSchema,
                z
                  .any()
                  .meta({
                    description: 'The outbound whisper flow to be used during an outbound call.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The outbound caller ID name, number, and outbound whisper flow.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQueuesInstanceIdQueueIdStatus: t.procedure
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        QueueId: z.string(),
        Status: z.enum(['ENABLED', 'DISABLED']).meta({ description: 'The status of the queue.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
