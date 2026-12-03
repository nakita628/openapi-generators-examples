import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AccessRequestSchema, PolicySchema } from '../components'

const t = initTRPC.create()

export const accessRequestsApproveRouter = t.router({
  postAccessRequestsApprove: t.procedure
    .input(
      z.object({
        id: z.uuid().meta({ description: 'Unique identifier for the access request.' }),
        permission: z
          .enum(['read', 'read_write', 'admin'])
          .default('read')
          .meta({ description: 'The permission to grant the requesting user.' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: AccessRequestSchema.exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
