import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        groupid: v.string(),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The unique name for the consumer instance. The name is unique within the scope of the consumer group. The name is used in URLs. If a name is not specified, a randomly generated name is assigned.',
            ),
          ),
        ),
        format: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The allowable message format for the consumer, which can be `binary` (default) or `json`. The messages are converted into a JSON format.',
            ),
          ),
        ),
        'auto.offset.reset': v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Resets the offset position for the consumer. If set to `latest` (default), messages are read from the latest offset. If set to `earliest`, messages are read from the first offset.',
            ),
          ),
        ),
        'fetch.min.bytes': v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Sets the minimum amount of data, in bytes, for the consumer to receive. The broker waits until the data to send exceeds this amount. Default is `1` byte.',
            ),
          ),
        ),
        'consumer.request.timeout.ms': v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Sets the maximum amount of time, in milliseconds, for the consumer to wait for messages for a request. If the timeout period is reached without a response, an error is returned. Default is `30000` (30 seconds).',
            ),
          ),
        ),
        'enable.auto.commit': v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If set to `true` (default), message offsets are committed automatically for the consumer. If set to `false`, message offsets must be committed manually.',
            ),
          ),
        ),
        'isolation.level': v.optional(
          v.pipe(
            v.string(),
            v.description(
              'If set to `read_uncommitted` (default), all transaction records are retrieved, indpendent of any transaction outcome. If set to `read_committed`, the records from committed transactions are retrieved.',
            ),
          ),
        ),
      }),
    )
    .output(CreatedConsumerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConsumersGroupidInstancesNamePositionsBeginning: t.procedure
    .input(
      v.object({
        groupid: v.string(),
        name: v.string(),
        partitions: v.optional(
          v.pipe(v.array(PartitionSchema), v.description('Array of topic partition identifiers.')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConsumersGroupidInstancesNamePositionsEnd: t.procedure
    .input(
      v.object({
        groupid: v.string(),
        name: v.string(),
        partitions: v.optional(
          v.pipe(v.array(PartitionSchema), v.description('Array of topic partition identifiers.')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConsumersGroupidInstancesNameSubscription: t.procedure
    .input(v.object({ groupid: v.string(), name: v.string() }))
    .output(SubscribedTopicListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConsumersGroupidInstancesNameSubscription: t.procedure
    .input(
      v.object({
        groupid: v.string(),
        name: v.string(),
        topics: v.optional(
          v.pipe(v.array(v.string()), v.description('List of topic names to subscribe to.')),
        ),
        topic_pattern: v.optional(
          v.pipe(v.string(), v.description('A regex topic pattern for matching multiple topics.')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConsumersGroupidInstancesNameSubscription: t.procedure
    .input(v.object({ groupid: v.string(), name: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConsumersGroupidInstancesNamePositions: t.procedure
    .input(
      v.object({
        groupid: v.string(),
        name: v.string(),
        offsets: v.optional(
          v.pipe(
            v.array(OffsetCommitSeekSchema),
            v.description('Array of offset positions for topic partitions.'),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConsumersGroupidInstancesNameAssignments: t.procedure
    .input(
      v.object({
        groupid: v.string(),
        name: v.string(),
        partitions: v.optional(
          v.pipe(v.array(PartitionSchema), v.description('Array of topic partition identifiers.')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConsumersGroupidInstancesNameRecords: t.procedure
    .input(
      v.object({
        groupid: v.string(),
        name: v.string(),
        timeout: v.optional(v.pipe(v.number(), v.integer())),
        max_bytes: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(ConsumerRecordListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConsumersGroupidInstancesName: t.procedure
    .input(v.object({ groupid: v.string(), name: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConsumersGroupidInstancesNameOffsets: t.procedure
    .input(
      v.object({
        groupid: v.string(),
        name: v.string(),
        offsets: v.optional(
          v.pipe(
            v.array(OffsetCommitSeekSchema),
            v.description('Array of offset positions for topic partitions.'),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
