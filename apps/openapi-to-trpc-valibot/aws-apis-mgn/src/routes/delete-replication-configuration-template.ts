import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DeleteReplicationConfigurationTemplateResponseSchema } from '../components'

const t = initTRPC.create()

export const DeleteReplicationConfigurationTemplateRouter = t.router({
  postDeleteReplicationConfigurationTemplate: t.procedure
    .input(
      v.object({
        replicationConfigurationTemplateID: v.pipe(
          v.pipe(v.string(), v.regex(/^rct-[0-9a-zA-Z]{17}$/), v.codePoints(21)),
          v.description(
            'Request to delete Replication Configuration Template from service by Replication Configuration Template ID.',
          ),
        ),
      }),
    )
    .output(DeleteReplicationConfigurationTemplateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
