import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ChangeMessageVisibilityBatchRequestEntrySchema,
  DeleteMessageBatchRequestEntrySchema,
  MessageAttributeNameSchema,
  MessageAttributeValueSchema,
  MessageSystemAttributeValueSchema,
  QueueAttributeNameSchema,
  SendMessageBatchRequestEntrySchema,
  StringSchema,
  TagKeySchema,
  TagValueSchema,
} from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  getAccountNumberQueueNameActionAddPermission: t.procedure
    .input(
      z.object({
        Label: z.string(),
        AWSAccountIds: z.array(z.intersection(StringSchema, z.any())),
        Actions: z.array(z.intersection(StringSchema, z.any())),
        AccountNumber: z.int(),
        QueueName: z.string(),
        Action: z.literal('AddPermission'),
        Version: z.literal('2012-11-05'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountNumberQueueNameActionChangeMessageVisibility: t.procedure
    .input(
      z.object({
        ReceiptHandle: z.string(),
        VisibilityTimeout: z.int(),
        AccountNumber: z.int(),
        QueueName: z.string(),
        Action: z.literal('ChangeMessageVisibility'),
        Version: z.literal('2012-11-05'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountNumberQueueNameActionChangeMessageVisibilityBatch: t.procedure
    .input(
      z.object({
        Entries: z.array(z.intersection(ChangeMessageVisibilityBatchRequestEntrySchema, z.any())),
        AccountNumber: z.int(),
        QueueName: z.string(),
        Action: z.literal('ChangeMessageVisibilityBatch'),
        Version: z.literal('2012-11-05'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountNumberQueueNameActionDeleteMessage: t.procedure
    .input(
      z.object({
        ReceiptHandle: z.string(),
        AccountNumber: z.int(),
        QueueName: z.string(),
        Action: z.literal('DeleteMessage'),
        Version: z.literal('2012-11-05'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountNumberQueueNameActionDeleteMessageBatch: t.procedure
    .input(
      z.object({
        Entries: z.array(z.intersection(DeleteMessageBatchRequestEntrySchema, z.any())),
        AccountNumber: z.int(),
        QueueName: z.string(),
        Action: z.literal('DeleteMessageBatch'),
        Version: z.literal('2012-11-05'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountNumberQueueNameActionDeleteQueue: t.procedure
    .input(
      z.object({
        AccountNumber: z.int(),
        QueueName: z.string(),
        Action: z.literal('DeleteQueue'),
        Version: z.literal('2012-11-05'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountNumberQueueNameActionGetQueueAttributes: t.procedure
    .input(
      z.object({
        AttributeNames: z.array(z.intersection(QueueAttributeNameSchema, z.any())).exactOptional(),
        AccountNumber: z.int(),
        QueueName: z.string(),
        Action: z.literal('GetQueueAttributes'),
        Version: z.literal('2012-11-05'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountNumberQueueNameActionListDeadLetterSourceQueues: t.procedure
    .input(
      z.object({
        NextToken: z.string().exactOptional(),
        MaxResults: z.int().exactOptional(),
        AccountNumber: z.int(),
        QueueName: z.string(),
        Action: z.literal('ListDeadLetterSourceQueues'),
        Version: z.literal('2012-11-05'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountNumberQueueNameActionListQueueTags: t.procedure
    .input(
      z.object({
        AccountNumber: z.int(),
        QueueName: z.string(),
        Action: z.literal('ListQueueTags'),
        Version: z.literal('2012-11-05'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountNumberQueueNameActionPurgeQueue: t.procedure
    .input(
      z.object({
        AccountNumber: z.int(),
        QueueName: z.string(),
        Action: z.literal('PurgeQueue'),
        Version: z.literal('2012-11-05'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountNumberQueueNameActionReceiveMessage: t.procedure
    .input(
      z.object({
        AttributeNames: z.array(z.intersection(QueueAttributeNameSchema, z.any())).exactOptional(),
        MessageAttributeNames: z
          .array(z.intersection(MessageAttributeNameSchema, z.any()))
          .exactOptional(),
        MaxNumberOfMessages: z.int().exactOptional(),
        VisibilityTimeout: z.int().exactOptional(),
        WaitTimeSeconds: z.int().exactOptional(),
        ReceiveRequestAttemptId: z.string().exactOptional(),
        AccountNumber: z.int(),
        QueueName: z.string(),
        Action: z.literal('ReceiveMessage'),
        Version: z.literal('2012-11-05'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountNumberQueueNameActionRemovePermission: t.procedure
    .input(
      z.object({
        Label: z.string(),
        AccountNumber: z.int(),
        QueueName: z.string(),
        Action: z.literal('RemovePermission'),
        Version: z.literal('2012-11-05'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountNumberQueueNameActionSendMessage: t.procedure
    .input(
      z.object({
        MessageBody: z.string(),
        DelaySeconds: z.int().exactOptional(),
        MessageAttribute: z.record(z.string(), MessageAttributeValueSchema).exactOptional(),
        MessageSystemAttribute: z
          .record(z.string(), MessageSystemAttributeValueSchema)
          .exactOptional(),
        MessageDeduplicationId: z.string().exactOptional(),
        MessageGroupId: z.string().exactOptional(),
        AccountNumber: z.int(),
        QueueName: z.string(),
        Action: z.literal('SendMessage'),
        Version: z.literal('2012-11-05'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountNumberQueueNameActionSendMessageBatch: t.procedure
    .input(
      z.object({
        Entries: z.array(z.intersection(SendMessageBatchRequestEntrySchema, z.any())),
        AccountNumber: z.int(),
        QueueName: z.string(),
        Action: z.literal('SendMessageBatch'),
        Version: z.literal('2012-11-05'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountNumberQueueNameActionSetQueueAttributes: t.procedure
    .input(
      z.object({
        Attribute: z.record(z.string(), StringSchema),
        AccountNumber: z.int(),
        QueueName: z.string(),
        Action: z.literal('SetQueueAttributes'),
        Version: z.literal('2012-11-05'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountNumberQueueNameActionTagQueue: t.procedure
    .input(
      z.object({
        Tags: z.record(z.string(), TagValueSchema),
        AccountNumber: z.int(),
        QueueName: z.string(),
        Action: z.literal('TagQueue'),
        Version: z.literal('2012-11-05'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountNumberQueueNameActionUntagQueue: t.procedure
    .input(
      z.object({
        TagKeys: z.array(z.intersection(TagKeySchema, z.any())),
        AccountNumber: z.int(),
        QueueName: z.string(),
        Action: z.literal('UntagQueue'),
        Version: z.literal('2012-11-05'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
