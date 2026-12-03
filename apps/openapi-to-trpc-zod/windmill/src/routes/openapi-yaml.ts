import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const openapiYamlRouter = t.router({
  getOpenapiYaml: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
