import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  OffsetRecordSentListSchema,
  OffsetsSummarySchema,
  PartitionMetadataSchema,
  ProducerRecordSchema,
  ProducerRecordToPartitionSchema,
  TopicMetadataSchema,
} from '../components'

const t = initTRPC.create()

export const topicsRouter = t.router({
  getTopics: t.procedure.output(v.array(v.string())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getTopicsTopicname: t.procedure
    .input(v.object({ topicname: v.string() }))
    .output(TopicMetadataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTopicsTopicname: t.procedure
    .input(
      v.object({
        topicname: v.string(),
        async: v.optional(v.boolean()),
        records: v.optional(
          v.pipe(v.array(ProducerRecordSchema), v.description('Array of records to send.')),
        ),
      }),
    )
    .output(OffsetRecordSentListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTopicsTopicnamePartitions: t.procedure
    .input(v.object({ topicname: v.string() }))
    .output(v.array(PartitionMetadataSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTopicsTopicnamePartitionsPartitionid: t.procedure
    .input(
      v.object({
        topicname: v.string(),
        partitionid: v.pipe(v.number(), v.integer(), v.minValue(0)),
      }),
    )
    .output(PartitionMetadataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTopicsTopicnamePartitionsPartitionid: t.procedure
    .input(
      v.object({
        topicname: v.string(),
        partitionid: v.pipe(v.number(), v.integer(), v.minValue(0)),
        async: v.optional(v.boolean()),
        records: v.optional(
          v.pipe(
            v.array(ProducerRecordToPartitionSchema),
            v.description('Array of records to send to the partition.'),
          ),
        ),
      }),
    )
    .output(OffsetRecordSentListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTopicsTopicnamePartitionsPartitionidOffsets: t.procedure
    .input(
      v.object({
        topicname: v.string(),
        partitionid: v.pipe(v.number(), v.integer(), v.minValue(0)),
      }),
    )
    .output(OffsetsSummarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
