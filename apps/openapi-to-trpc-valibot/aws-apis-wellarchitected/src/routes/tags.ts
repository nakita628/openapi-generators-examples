import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({ WorkloadArn: v.pipe(v.string(), v.description('The ARN for the workload.')) }),
    )
    .output(ListTagsForResourceOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagsWorkloadArn: t.procedure
    .input(
      v.object({
        WorkloadArn: v.pipe(v.string(), v.description('The ARN for the workload.')),
        Tags: v.pipe(
          v.record(v.string(), TagValueSchema),
          v.description('The tags for the resource.'),
        ),
      }),
    )
    .output(TagResourceOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTagsWorkloadArnTagKeys: t.procedure
    .input(
      v.object({
        WorkloadArn: v.pipe(v.string(), v.description('The ARN for the workload.')),
        tagKeys: v.pipe(v.array(TagKeySchema), v.minLength(1), v.maxLength(50)),
      }),
    )
    .output(UntagResourceOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
