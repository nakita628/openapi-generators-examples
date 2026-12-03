import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TagSchema } from '../components'

const t = initTRPC.create()

export const tagsOperationTagResourceRouter = t.router({
  postTagsOperationTagResource: t.procedure
    .input(
      z.object({
        operation: z.literal('tag-resource'),
        ResourceARN: z
          .string()
          .regex(/^arn[\/\:\-\_\.a-zA-Z0-9]+$/)
          .min(1)
          .max(1024)
          .meta({ description: 'The resource ARN.' }),
        Tags: z.array(TagSchema).min(1).max(50).meta({ description: 'The tag key-value pairs.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
