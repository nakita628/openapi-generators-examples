import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        Label: v.string(),
        AWSAccountIds: v.array(v.intersect([StringSchema, v.any()])),
        Actions: v.array(v.intersect([StringSchema, v.any()])),
        AccountNumber: v.pipe(v.number(), v.integer()),
        QueueName: v.string(),
        Action: v.literal('AddPermission'),
        Version: v.literal('2012-11-05'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountNumberQueueNameActionChangeMessageVisibility: t.procedure
    .input(
      v.object({
        ReceiptHandle: v.string(),
        VisibilityTimeout: v.pipe(v.number(), v.integer()),
        AccountNumber: v.pipe(v.number(), v.integer()),
        QueueName: v.string(),
        Action: v.literal('ChangeMessageVisibility'),
        Version: v.literal('2012-11-05'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountNumberQueueNameActionChangeMessageVisibilityBatch: t.procedure
    .input(
      v.object({
        Entries: v.array(v.intersect([ChangeMessageVisibilityBatchRequestEntrySchema, v.any()])),
        AccountNumber: v.pipe(v.number(), v.integer()),
        QueueName: v.string(),
        Action: v.literal('ChangeMessageVisibilityBatch'),
        Version: v.literal('2012-11-05'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountNumberQueueNameActionDeleteMessage: t.procedure
    .input(
      v.object({
        ReceiptHandle: v.string(),
        AccountNumber: v.pipe(v.number(), v.integer()),
        QueueName: v.string(),
        Action: v.literal('DeleteMessage'),
        Version: v.literal('2012-11-05'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountNumberQueueNameActionDeleteMessageBatch: t.procedure
    .input(
      v.object({
        Entries: v.array(v.intersect([DeleteMessageBatchRequestEntrySchema, v.any()])),
        AccountNumber: v.pipe(v.number(), v.integer()),
        QueueName: v.string(),
        Action: v.literal('DeleteMessageBatch'),
        Version: v.literal('2012-11-05'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountNumberQueueNameActionDeleteQueue: t.procedure
    .input(
      v.object({
        AccountNumber: v.pipe(v.number(), v.integer()),
        QueueName: v.string(),
        Action: v.literal('DeleteQueue'),
        Version: v.literal('2012-11-05'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountNumberQueueNameActionGetQueueAttributes: t.procedure
    .input(
      v.object({
        AttributeNames: v.optional(v.array(v.intersect([QueueAttributeNameSchema, v.any()]))),
        AccountNumber: v.pipe(v.number(), v.integer()),
        QueueName: v.string(),
        Action: v.literal('GetQueueAttributes'),
        Version: v.literal('2012-11-05'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountNumberQueueNameActionListDeadLetterSourceQueues: t.procedure
    .input(
      v.object({
        NextToken: v.optional(v.string()),
        MaxResults: v.optional(v.pipe(v.number(), v.integer())),
        AccountNumber: v.pipe(v.number(), v.integer()),
        QueueName: v.string(),
        Action: v.literal('ListDeadLetterSourceQueues'),
        Version: v.literal('2012-11-05'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountNumberQueueNameActionListQueueTags: t.procedure
    .input(
      v.object({
        AccountNumber: v.pipe(v.number(), v.integer()),
        QueueName: v.string(),
        Action: v.literal('ListQueueTags'),
        Version: v.literal('2012-11-05'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountNumberQueueNameActionPurgeQueue: t.procedure
    .input(
      v.object({
        AccountNumber: v.pipe(v.number(), v.integer()),
        QueueName: v.string(),
        Action: v.literal('PurgeQueue'),
        Version: v.literal('2012-11-05'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountNumberQueueNameActionReceiveMessage: t.procedure
    .input(
      v.object({
        AttributeNames: v.optional(v.array(v.intersect([QueueAttributeNameSchema, v.any()]))),
        MessageAttributeNames: v.optional(
          v.array(v.intersect([MessageAttributeNameSchema, v.any()])),
        ),
        MaxNumberOfMessages: v.optional(v.pipe(v.number(), v.integer())),
        VisibilityTimeout: v.optional(v.pipe(v.number(), v.integer())),
        WaitTimeSeconds: v.optional(v.pipe(v.number(), v.integer())),
        ReceiveRequestAttemptId: v.optional(v.string()),
        AccountNumber: v.pipe(v.number(), v.integer()),
        QueueName: v.string(),
        Action: v.literal('ReceiveMessage'),
        Version: v.literal('2012-11-05'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountNumberQueueNameActionRemovePermission: t.procedure
    .input(
      v.object({
        Label: v.string(),
        AccountNumber: v.pipe(v.number(), v.integer()),
        QueueName: v.string(),
        Action: v.literal('RemovePermission'),
        Version: v.literal('2012-11-05'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountNumberQueueNameActionSendMessage: t.procedure
    .input(
      v.object({
        MessageBody: v.string(),
        DelaySeconds: v.optional(v.pipe(v.number(), v.integer())),
        MessageAttribute: v.optional(v.record(v.string(), MessageAttributeValueSchema)),
        MessageSystemAttribute: v.optional(v.record(v.string(), MessageSystemAttributeValueSchema)),
        MessageDeduplicationId: v.optional(v.string()),
        MessageGroupId: v.optional(v.string()),
        AccountNumber: v.pipe(v.number(), v.integer()),
        QueueName: v.string(),
        Action: v.literal('SendMessage'),
        Version: v.literal('2012-11-05'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountNumberQueueNameActionSendMessageBatch: t.procedure
    .input(
      v.object({
        Entries: v.array(v.intersect([SendMessageBatchRequestEntrySchema, v.any()])),
        AccountNumber: v.pipe(v.number(), v.integer()),
        QueueName: v.string(),
        Action: v.literal('SendMessageBatch'),
        Version: v.literal('2012-11-05'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountNumberQueueNameActionSetQueueAttributes: t.procedure
    .input(
      v.object({
        Attribute: v.record(v.string(), StringSchema),
        AccountNumber: v.pipe(v.number(), v.integer()),
        QueueName: v.string(),
        Action: v.literal('SetQueueAttributes'),
        Version: v.literal('2012-11-05'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountNumberQueueNameActionTagQueue: t.procedure
    .input(
      v.object({
        Tags: v.record(v.string(), TagValueSchema),
        AccountNumber: v.pipe(v.number(), v.integer()),
        QueueName: v.string(),
        Action: v.literal('TagQueue'),
        Version: v.literal('2012-11-05'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountNumberQueueNameActionUntagQueue: t.procedure
    .input(
      v.object({
        TagKeys: v.array(v.intersect([TagKeySchema, v.any()])),
        AccountNumber: v.pipe(v.number(), v.integer()),
        QueueName: v.string(),
        Action: v.literal('UntagQueue'),
        Version: v.literal('2012-11-05'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
