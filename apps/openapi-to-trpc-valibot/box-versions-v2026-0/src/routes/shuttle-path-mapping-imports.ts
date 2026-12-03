import { initTRPC, TRPCError } from '@trpc/server'
import { ShuttlePathMappingImportCreateRequestSchema } from '../components'

const t = initTRPC.create()

export const shuttlePathMappingImportsRouter = t.router({
  postShuttlePathMappingImports: t.procedure
    .input(ShuttlePathMappingImportCreateRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
