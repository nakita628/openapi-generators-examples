import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ProviderSchema, ProviderTemplateFunctionSchema } from '../components'

const t = initTRPC.create()

export const providersRouter = t.router({
  getProviders: t.procedure.output(z.object({ data: z.array(ProviderSchema) })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getProvidersProvider: t.procedure
    .input(z.object({ provider: z.string() }))
    .output(z.object({ data: ProviderSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersProviderTemplates: t.procedure
    .input(z.object({ provider: z.string() }))
    .output(z.object({ data: z.array(ProviderTemplateFunctionSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
