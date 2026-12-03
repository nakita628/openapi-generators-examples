import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DeleteStreamOutputSchema } from '../components'

const t = initTRPC.create()

export const deleteStreamRouter = t.router({
  postDeleteStream: t.procedure
    .input(
      z.object({
        StreamARN: z
          .string()
          .regex(/arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/)
          .min(1)
          .max(1024)
          .meta({
            description: 'The Amazon Resource Name (ARN) of the stream that you want to delete. ',
          }),
        CurrentVersion: z
          .string()
          .regex(/[a-zA-Z0-9]+/)
          .min(1)
          .max(64)
          .meta({
            description:
              '<p>Optional: The version of the stream that you want to delete. </p> <p>Specify the version as a safeguard to ensure that your are deleting the correct stream. To get the stream version, use the <code>DescribeStream</code> API.</p> <p>If not specified, only the <code>CreationTime</code> is checked before deleting the stream.</p>',
          })
          .exactOptional(),
      }),
    )
    .output(DeleteStreamOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
