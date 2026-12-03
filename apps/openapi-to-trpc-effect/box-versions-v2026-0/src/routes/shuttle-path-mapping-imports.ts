import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ShuttlePathMappingImportCreateRequestSchema } from '../components'

const t = initTRPC.create()

export const shuttlePathMappingImportsRouter = t.router({
  postShuttlePathMappingImports: t.procedure
    .input(Schema.toStandardSchemaV1(ShuttlePathMappingImportCreateRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
