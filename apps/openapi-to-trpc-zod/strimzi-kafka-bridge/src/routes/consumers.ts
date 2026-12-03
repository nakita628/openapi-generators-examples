import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ConsumerRecordListSchema,
  CreatedConsumerSchema,
  OffsetCommitSeekSchema,
  PartitionSchema,
  SubscribedTopicListSchema,
} from '../components'

const t = initTRPC.create()

export const consumersRouter = t.router({
  postConsumersGroupid: t.procedure
    .input(
      z.object({
        groupid: z.string(),
        name: z
          .string()
          .meta({
            description:
              'The unique name for the consumer instance. The name is unique within the scope of the consumer group. The name is used in URLs. If a name is not specified, a randomly generated name is assigned.',
          })
          .exactOptional(),
        format: z
          .string()
          .meta({
            description:
              'The allowable message format for the consumer, which can be `binary` (default) or `json`. The messages are converted into a JSON format.',
          })
          .exactOptional(),
        'auto.offset.reset': z
          .string()
          .meta({
            description:
              'Resets the offset position for the consumer. If set to `latest` (default), messages are read from the latest offset. If set to `earliest`, messages are read from the first offset.',
          })
          .exactOptional(),
        'fetch.min.bytes': z
          .int()
          .meta({
            description:
              'Sets the minimum amount of data, in bytes, for the consumer to receive. The broker waits until the data to send exceeds this amount. Default is `1` byte.',
          })
          .exactOptional(),
        'consumer.request.timeout.ms': z
          .int()
          .meta({
            description:
              'Sets the maximum amount of time, in milliseconds, for the consumer to wait for messages for a request. If the timeout period is reached without a response, an error is returned. Default is `30000` (30 seconds).',
          })
          .exactOptional(),
        'enable.auto.commit': z
          .boolean()
          .meta({
            description:
              'If set to `true` (default), message offsets are committed automatically for the consumer. If set to `false`, message offsets must be committed manually.',
          })
          .exactOptional(),
        'isolation.level': z
          .string()
          .meta({
            description:
              'If set to `read_uncommitted` (default), all transaction records are retrieved, indpendent of any transaction outcome. If set to `read_committed`, the records from committed transactions are retrieved.',
          })
          .exactOptional(),
      }),
    )
    .output(CreatedConsumerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConsumersGroupidInstancesNamePositionsBeginning: t.procedure
    .input(
      z.object({
        groupid: z.string(),
        name: z.string(),
        partitions: z
          .array(PartitionSchema)
          .meta({ description: 'Array of topic partition identifiers.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConsumersGroupidInstancesNamePositionsEnd: t.procedure
    .input(
      z.object({
        groupid: z.string(),
        name: z.string(),
        partitions: z
          .array(PartitionSchema)
          .meta({ description: 'Array of topic partition identifiers.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConsumersGroupidInstancesNameSubscription: t.procedure
    .input(z.object({ groupid: z.string(), name: z.string() }))
    .output(SubscribedTopicListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConsumersGroupidInstancesNameSubscription: t.procedure
    .input(
      z.object({
        groupid: z.string(),
        name: z.string(),
        topics: z
          .array(z.string())
          .meta({ description: 'List of topic names to subscribe to.' })
          .exactOptional(),
        topic_pattern: z
          .string()
          .meta({ description: 'A regex topic pattern for matching multiple topics.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConsumersGroupidInstancesNameSubscription: t.procedure
    .input(z.object({ groupid: z.string(), name: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConsumersGroupidInstancesNamePositions: t.procedure
    .input(
      z.object({
        groupid: z.string(),
        name: z.string(),
        offsets: z
          .array(OffsetCommitSeekSchema)
          .meta({ description: 'Array of offset positions for topic partitions.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConsumersGroupidInstancesNameAssignments: t.procedure
    .input(
      z.object({
        groupid: z.string(),
        name: z.string(),
        partitions: z
          .array(PartitionSchema)
          .meta({ description: 'Array of topic partition identifiers.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConsumersGroupidInstancesNameRecords: t.procedure
    .input(
      z.object({
        groupid: z.string(),
        name: z.string(),
        timeout: z.int().exactOptional(),
        max_bytes: z.int().exactOptional(),
      }),
    )
    .output(ConsumerRecordListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConsumersGroupidInstancesName: t.procedure
    .input(z.object({ groupid: z.string(), name: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConsumersGroupidInstancesNameOffsets: t.procedure
    .input(
      z.object({
        groupid: z.string(),
        name: z.string(),
        offsets: z
          .array(OffsetCommitSeekSchema)
          .meta({ description: 'Array of offset positions for topic partitions.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
