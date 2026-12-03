import { initTRPC, TRPCError } from '@trpc/server'
import { GetSupportedResourceTypesOutputSchema } from '../components'

const t = initTRPC.create()

export const supportedResourceTypesRouter = t.router({
  getSupportedResourceTypes: t.procedure.output(GetSupportedResourceTypesOutputSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
