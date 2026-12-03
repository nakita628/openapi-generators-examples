import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DeployKeySchema } from '../components'

const t = initTRPC.create()

export const deployKeysRouter = t.router({
  getDeployKeys: t.procedure.output(v.array(DeployKeySchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postDeployKeys: t.procedure.output(DeployKeySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getDeployKeysKeyId: t.procedure
    .input(v.object({ key_id: v.string() }))
    .output(DeployKeySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeployKeysKeyId: t.procedure.input(v.object({ key_id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
