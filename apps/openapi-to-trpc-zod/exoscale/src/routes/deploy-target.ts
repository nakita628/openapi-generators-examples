import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DeployTargetSchema } from '../components'

const t = initTRPC.create()

export const deployTargetRouter = t.router({
  getDeployTarget: t.procedure
    .output(z.object({ 'deploy-targets': z.array(DeployTargetSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeployTargetId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(DeployTargetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
