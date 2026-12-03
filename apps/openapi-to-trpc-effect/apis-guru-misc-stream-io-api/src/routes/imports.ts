import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateImportRequestSchema,
  CreateImportResponseSchema,
  GetImportResponseSchema,
  ListImportsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const importsRouter = t.router({
  getImports: t.procedure.output(Schema.toStandardSchemaV1(ListImportsResponseSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postImports: t.procedure
    .input(Schema.toStandardSchemaV1(CreateImportRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateImportResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImportsId: t.procedure.output(Schema.toStandardSchemaV1(GetImportResponseSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
