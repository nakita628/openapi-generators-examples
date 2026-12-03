import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DeleteReplicationConfigurationTemplateResponseSchema } from '../components'

const t = initTRPC.create()

export const DeleteReplicationConfigurationTemplateRouter = t.router({
  postDeleteReplicationConfigurationTemplate: t.procedure
    .input(
      z.object({
        replicationConfigurationTemplateID: z
          .string()
          .regex(/^rct-[0-9a-zA-Z]{17}$/)
          .length(21)
          .meta({
            description:
              'Request to delete Replication Configuration Template from service by Replication Configuration Template ID.',
          }),
      }),
    )
    .output(DeleteReplicationConfigurationTemplateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
