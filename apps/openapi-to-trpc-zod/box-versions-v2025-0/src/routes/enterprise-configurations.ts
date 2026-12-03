import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { EnterpriseConfigurationSchema } from '../components'

const t = initTRPC.create()

export const enterpriseConfigurationsRouter = t.router({
  getEnterpriseConfigurationsEnterpriseId: t.procedure
    .input(z.object({ enterprise_id: z.string(), categories: z.array(z.string()) }))
    .output(EnterpriseConfigurationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
