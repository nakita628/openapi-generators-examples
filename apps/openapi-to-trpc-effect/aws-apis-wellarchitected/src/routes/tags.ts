import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ListTagsForResourceOutputSchema,
  TagKeySchema,
  TagResourceOutputSchema,
  TagValueSchema,
  UntagResourceOutputSchema,
} from '../components'

const t = initTRPC.create()

export const tagsRouter = t.router({
  getTagsWorkloadArn: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          WorkloadArn: Schema.String.annotate({ description: 'The ARN for the workload.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListTagsForResourceOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagsWorkloadArn: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          WorkloadArn: Schema.String.annotate({ description: 'The ARN for the workload.' }),
          Tags: Schema.Record(Schema.String, TagValueSchema).annotate({
            description: 'The tags for the resource.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TagResourceOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTagsWorkloadArnTagKeys: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          WorkloadArn: Schema.String.annotate({ description: 'The ARN for the workload.' }),
          tagKeys: Schema.Array(TagKeySchema).check(Schema.isMinLength(1), Schema.isMaxLength(50)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UntagResourceOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
