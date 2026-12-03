import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupid: Schema.String,
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The unique name for the consumer instance. The name is unique within the scope of the consumer group. The name is used in URLs. If a name is not specified, a randomly generated name is assigned.',
            }),
          ),
          format: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The allowable message format for the consumer, which can be `binary` (default) or `json`. The messages are converted into a JSON format.',
            }),
          ),
          'auto.offset.reset': Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Resets the offset position for the consumer. If set to `latest` (default), messages are read from the latest offset. If set to `earliest`, messages are read from the first offset.',
            }),
          ),
          'fetch.min.bytes': Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'Sets the minimum amount of data, in bytes, for the consumer to receive. The broker waits until the data to send exceeds this amount. Default is `1` byte.',
            }),
          ),
          'consumer.request.timeout.ms': Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'Sets the maximum amount of time, in milliseconds, for the consumer to wait for messages for a request. If the timeout period is reached without a response, an error is returned. Default is `30000` (30 seconds).',
            }),
          ),
          'enable.auto.commit': Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If set to `true` (default), message offsets are committed automatically for the consumer. If set to `false`, message offsets must be committed manually.',
            }),
          ),
          'isolation.level': Schema.optionalKey(
            Schema.String.annotate({
              description:
                'If set to `read_uncommitted` (default), all transaction records are retrieved, indpendent of any transaction outcome. If set to `read_committed`, the records from committed transactions are retrieved.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreatedConsumerSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConsumersGroupidInstancesNamePositionsBeginning: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupid: Schema.String,
          name: Schema.String,
          partitions: Schema.optionalKey(
            Schema.Array(PartitionSchema).annotate({
              description: 'Array of topic partition identifiers.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConsumersGroupidInstancesNamePositionsEnd: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupid: Schema.String,
          name: Schema.String,
          partitions: Schema.optionalKey(
            Schema.Array(PartitionSchema).annotate({
              description: 'Array of topic partition identifiers.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConsumersGroupidInstancesNameSubscription: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ groupid: Schema.String, name: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(SubscribedTopicListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConsumersGroupidInstancesNameSubscription: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupid: Schema.String,
          name: Schema.String,
          topics: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'List of topic names to subscribe to.',
            }),
          ),
          topic_pattern: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A regex topic pattern for matching multiple topics.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConsumersGroupidInstancesNameSubscription: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ groupid: Schema.String, name: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConsumersGroupidInstancesNamePositions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupid: Schema.String,
          name: Schema.String,
          offsets: Schema.optionalKey(
            Schema.Array(OffsetCommitSeekSchema).annotate({
              description: 'Array of offset positions for topic partitions.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConsumersGroupidInstancesNameAssignments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupid: Schema.String,
          name: Schema.String,
          partitions: Schema.optionalKey(
            Schema.Array(PartitionSchema).annotate({
              description: 'Array of topic partition identifiers.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConsumersGroupidInstancesNameRecords: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupid: Schema.String,
          name: Schema.String,
          timeout: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          max_bytes: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConsumerRecordListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConsumersGroupidInstancesName: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ groupid: Schema.String, name: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConsumersGroupidInstancesNameOffsets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupid: Schema.String,
          name: Schema.String,
          offsets: Schema.optionalKey(
            Schema.Array(OffsetCommitSeekSchema).annotate({
              description: 'Array of offset positions for topic partitions.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
