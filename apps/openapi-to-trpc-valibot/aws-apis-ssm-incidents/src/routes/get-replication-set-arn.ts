import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetReplicationSetOutputSchema } from '../components'

const t = initTRPC.create()

export const getReplicationSetArnRouter = t.router({
  getGetReplicationSetArn: t.procedure
    .input(
      v.object({
        arn: v.pipe(
          v.string(),
          v.regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/),
          v.minCodePoints(0),
          v.maxCodePoints(1000),
        ),
      }),
    )
    .output(GetReplicationSetOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
