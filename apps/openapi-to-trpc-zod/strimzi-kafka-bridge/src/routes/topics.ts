import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
  getTopics: t.procedure.output(z.array(z.string())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getTopicsTopicname: t.procedure
    .input(z.object({ topicname: z.string() }))
    .output(TopicMetadataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTopicsTopicname: t.procedure
    .input(
      z.object({
        topicname: z.string(),
        async: z.boolean().exactOptional(),
        records: z
          .array(ProducerRecordSchema)
          .meta({ description: 'Array of records to send.' })
          .exactOptional(),
      }),
    )
    .output(OffsetRecordSentListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTopicsTopicnamePartitions: t.procedure
    .input(z.object({ topicname: z.string() }))
    .output(z.array(PartitionMetadataSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTopicsTopicnamePartitionsPartitionid: t.procedure
    .input(z.object({ topicname: z.string(), partitionid: z.int().min(0) }))
    .output(PartitionMetadataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTopicsTopicnamePartitionsPartitionid: t.procedure
    .input(
      z.object({
        topicname: z.string(),
        partitionid: z.int().min(0),
        async: z.boolean().exactOptional(),
        records: z
          .array(ProducerRecordToPartitionSchema)
          .meta({ description: 'Array of records to send to the partition.' })
          .exactOptional(),
      }),
    )
    .output(OffsetRecordSentListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTopicsTopicnamePartitionsPartitionidOffsets: t.procedure
    .input(z.object({ topicname: z.string(), partitionid: z.int().min(0) }))
    .output(OffsetsSummarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
