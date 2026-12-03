import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DeployKeySchema } from '../components'

const t = initTRPC.create()

export const deployKeysRouter = t.router({
  getDeployKeys: t.procedure.output(z.array(DeployKeySchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postDeployKeys: t.procedure.output(DeployKeySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getDeployKeysKeyId: t.procedure
    .input(z.object({ key_id: z.string() }))
    .output(DeployKeySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeployKeysKeyId: t.procedure.input(z.object({ key_id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
