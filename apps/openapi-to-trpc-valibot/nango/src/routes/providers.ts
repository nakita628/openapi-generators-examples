import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ProviderSchema, ProviderTemplateFunctionSchema } from '../components'

const t = initTRPC.create()

export const providersRouter = t.router({
  getProviders: t.procedure.output(v.object({ data: v.array(ProviderSchema) })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getProvidersProvider: t.procedure
    .input(v.object({ provider: v.string() }))
    .output(v.object({ data: ProviderSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersProviderTemplates: t.procedure
    .input(v.object({ provider: v.string() }))
    .output(v.object({ data: v.array(ProviderTemplateFunctionSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
