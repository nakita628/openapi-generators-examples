import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SecuredApiKeyRestrictionsSchema } from '../components'

const t = initTRPC.create()

export const generateSecuredApiKeyRouter = t.router({
  getGenerateSecuredApiKey: t.procedure
    .input(z.object({ parentApiKey: z.string(), restrictions: SecuredApiKeyRestrictionsSchema }))
    .output(z.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
