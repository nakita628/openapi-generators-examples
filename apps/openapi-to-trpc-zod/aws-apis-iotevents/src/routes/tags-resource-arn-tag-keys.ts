import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TagKeySchema, UntagResourceResponseSchema } from '../components'

const t = initTRPC.create()

export const tagsResourceArnTagKeysRouter = t.router({
  deleteTagsResourceArnTagKeys: t.procedure
    .input(z.object({ resourceArn: z.string().min(1).max(2048), tagKeys: z.array(TagKeySchema) }))
    .output(UntagResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
