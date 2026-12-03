import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TagResourceOutputSchema, TagSchema } from '../components'

const t = initTRPC.create()

export const TagResourceRouter = t.router({
  postTagResource: t.procedure
    .input(
      z.object({
        ResourceARN: z
          .string()
          .regex(/arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/)
          .min(1)
          .max(1024)
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the signaling channel to which you want to add tags.',
          }),
        Tags: z
          .array(TagSchema)
          .min(1)
          .max(50)
          .meta({
            description:
              'A list of tags to associate with the specified signaling channel. Each tag is a key-value pair.',
          }),
      }),
    )
    .output(TagResourceOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
