import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TagKeySchema } from '../components'

const t = initTRPC.create()

export const tagsOperationUntagResourceRouter = t.router({
  postTagsOperationUntagResource: t.procedure
    .input(
      z.object({
        operation: z.literal('untag-resource'),
        ResourceARN: z
          .string()
          .regex(/^arn[\/\:\-\_\.a-zA-Z0-9]+$/)
          .min(1)
          .max(1024)
          .meta({ description: 'The resource ARN.' }),
        TagKeys: z.array(TagKeySchema).min(1).max(50).meta({ description: 'The tag keys.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
