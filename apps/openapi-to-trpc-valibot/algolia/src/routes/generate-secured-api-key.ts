import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SecuredApiKeyRestrictionsSchema } from '../components'

const t = initTRPC.create()

export const generateSecuredApiKeyRouter = t.router({
  getGenerateSecuredApiKey: t.procedure
    .input(v.object({ parentApiKey: v.string(), restrictions: SecuredApiKeyRestrictionsSchema }))
    .output(v.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
