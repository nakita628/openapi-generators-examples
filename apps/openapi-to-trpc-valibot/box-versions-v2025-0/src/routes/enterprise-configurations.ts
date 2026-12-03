import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { EnterpriseConfigurationSchema } from '../components'

const t = initTRPC.create()

export const enterpriseConfigurationsRouter = t.router({
  getEnterpriseConfigurationsEnterpriseId: t.procedure
    .input(v.object({ enterprise_id: v.string(), categories: v.array(v.string()) }))
    .output(EnterpriseConfigurationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
