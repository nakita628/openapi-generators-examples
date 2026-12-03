import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { InvokeWithResponseStreamResponseSchema } from '../components'

const t = initTRPC.create()

export const _20211115Router = t.router({
  post20211115FunctionsFunctionNameResponseStreamingInvocations: t.procedure
    .input(
      z.object({
        FunctionName: z
          .string()
          .regex(
            /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_\.]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
          )
          .min(1)
          .max(170),
        Qualifier: z
          .string()
          .regex(/(|[a-zA-Z0-9$_-]+)/)
          .min(1)
          .max(128)
          .exactOptional(),
        Payload: z
          .string()
          .meta({
            description:
              '<p>The JSON that you want to provide to your Lambda function as input.</p> <p>You can enter the JSON directly. For example, <code>--payload \'{ "key": "value" }\'</code>. You can also specify a file path. For example, <code>--payload file://payload.json</code>.</p>',
          })
          .exactOptional(),
      }),
    )
    .output(InvokeWithResponseStreamResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
