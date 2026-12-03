import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DeleteReplicationSetOutputSchema } from '../components'

const t = initTRPC.create()

export const deleteReplicationSetArnRouter = t.router({
  postDeleteReplicationSetArn: t.procedure
    .input(
      z.object({
        arn: z
          .string()
          .regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
          .min(0)
          .max(1000),
      }),
    )
    .output(DeleteReplicationSetOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
