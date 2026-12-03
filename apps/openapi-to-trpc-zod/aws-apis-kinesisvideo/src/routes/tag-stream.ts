import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TagStreamOutputSchema, TagValueSchema } from '../components'

const t = initTRPC.create()

export const tagStreamRouter = t.router({
  postTagStream: t.procedure
    .input(
      z.object({
        StreamARN: z
          .string()
          .regex(/arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/)
          .min(1)
          .max(1024)
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the resource that you want to add the tag or tags to.',
          })
          .exactOptional(),
        StreamName: z
          .string()
          .regex(/[a-zA-Z0-9_.-]+/)
          .min(1)
          .max(256)
          .meta({ description: 'The name of the stream that you want to add the tag or tags to.' })
          .exactOptional(),
        Tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              'A list of tags to associate with the specified stream. Each tag is a key-value pair (the value is optional).',
          }),
      }),
    )
    .output(TagStreamOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
