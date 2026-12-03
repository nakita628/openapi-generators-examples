import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ShuttleSubjectMappingImportCreateRequestSchema } from '../components'

const t = initTRPC.create()

export const shuttleSubjectMappingImportsRouter = t.router({
  postShuttleSubjectMappingImports: t.procedure
    .input(Schema.toStandardSchemaV1(ShuttleSubjectMappingImportCreateRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
