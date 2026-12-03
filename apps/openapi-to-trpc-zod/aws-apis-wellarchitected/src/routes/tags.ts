import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.object({ WorkloadArn: z.string().meta({ description: 'The ARN for the workload.' }) }))
    .output(ListTagsForResourceOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagsWorkloadArn: t.procedure
    .input(
      z.object({
        WorkloadArn: z.string().meta({ description: 'The ARN for the workload.' }),
        Tags: z
          .record(z.string(), TagValueSchema)
          .meta({ description: 'The tags for the resource.' }),
      }),
    )
    .output(TagResourceOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTagsWorkloadArnTagKeys: t.procedure
    .input(
      z.object({
        WorkloadArn: z.string().meta({ description: 'The ARN for the workload.' }),
        tagKeys: z.array(TagKeySchema).min(1).max(50),
      }),
    )
    .output(UntagResourceOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
