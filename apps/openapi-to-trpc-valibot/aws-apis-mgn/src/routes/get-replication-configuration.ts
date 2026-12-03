import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ReplicationConfigurationSchema } from '../components'

const t = initTRPC.create()

export const GetReplicationConfigurationRouter = t.router({
  postGetReplicationConfiguration: t.procedure
    .input(
      v.object({
        sourceServerID: v.pipe(
          v.pipe(v.string(), v.regex(/^s-[0-9a-zA-Z]{17}$/), v.codePoints(19)),
          v.description('Request to get Replication Configuration by Source Server ID.'),
        ),
      }),
    )
    .output(ReplicationConfigurationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
