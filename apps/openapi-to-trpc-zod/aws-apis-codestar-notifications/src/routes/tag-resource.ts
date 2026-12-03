import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TagResourceResultSchema, TagValueSchema } from '../components'

const t = initTRPC.create()

export const tagResourceRouter = t.router({
  postTagResource: t.procedure
    .input(
      z.object({
        Arn: z
          .string()
          .regex(/^arn:aws[^:\s]*:codestar-notifications:[^:\s]+:\d{12}:notificationrule\/(.*\S)?$/)
          .meta({ description: 'The Amazon Resource Name (ARN) of the notification rule to tag.' }),
        Tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              'The list of tags to associate with the resource. Tag key names cannot start with "<code>aws</code>".',
          }),
      }),
    )
    .output(TagResourceResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
