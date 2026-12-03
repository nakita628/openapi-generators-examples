import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TagKeySchema, UntagResourceOutputSchema } from '../components'

const t = initTRPC.create()

export const UntagResourceRouter = t.router({
  postUntagResource: t.procedure
    .input(
      z.object({
        ResourceARN: z
          .string()
          .regex(/arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/)
          .min(1)
          .max(1024)
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the signaling channel from which you want to remove tags.',
          }),
        TagKeyList: z
          .array(TagKeySchema)
          .min(1)
          .max(50)
          .meta({ description: 'A list of the keys of the tags that you want to remove.' }),
      }),
    )
    .output(UntagResourceOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
