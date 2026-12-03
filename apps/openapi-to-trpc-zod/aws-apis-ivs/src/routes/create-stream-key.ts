import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CreateStreamKeyResponseSchema, TagValueSchema } from '../components'

const t = initTRPC.create()

export const CreateStreamKeyRouter = t.router({
  postCreateStreamKey: t.procedure
    .input(
      z.object({
        channelArn: z
          .string()
          .regex(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:channel\/[a-zA-Z0-9-]+$/)
          .min(1)
          .max(128)
          .meta({ description: 'ARN of the channel for which to create the stream key.' }),
        tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              'Array of 1-50 maps, each of the form <code>string:string (key:value)</code>. See <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services Resources</a> for more information, including restrictions that apply to tags and "Tag naming limits and requirements"; Amazon IVS has no service-specific constraints beyond what is documented there.',
          })
          .exactOptional(),
      }),
    )
    .output(CreateStreamKeyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
