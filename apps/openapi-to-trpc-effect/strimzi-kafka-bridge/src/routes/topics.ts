import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
  getTopics: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTopicsTopicname: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ topicname: Schema.String })))
    .output(Schema.toStandardSchemaV1(TopicMetadataSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTopicsTopicname: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          topicname: Schema.String,
          async: Schema.optionalKey(Schema.Boolean),
          records: Schema.optionalKey(
            Schema.Array(ProducerRecordSchema).annotate({
              description: 'Array of records to send.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OffsetRecordSentListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTopicsTopicnamePartitions: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ topicname: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(PartitionMetadataSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTopicsTopicnamePartitionsPartitionid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          topicname: Schema.String,
          partitionid: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PartitionMetadataSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTopicsTopicnamePartitionsPartitionid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          topicname: Schema.String,
          partitionid: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          async: Schema.optionalKey(Schema.Boolean),
          records: Schema.optionalKey(
            Schema.Array(ProducerRecordToPartitionSchema).annotate({
              description: 'Array of records to send to the partition.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OffsetRecordSentListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTopicsTopicnamePartitionsPartitionidOffsets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          topicname: Schema.String,
          partitionid: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OffsetsSummarySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
