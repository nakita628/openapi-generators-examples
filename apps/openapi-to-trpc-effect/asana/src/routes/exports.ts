import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GraphExportRequestSchema,
  GraphExportResponseSchema,
  ResourceExportRequestSchema,
  ResourceExportResponseSchema,
} from '../components'

const t = initTRPC.create()

export const exportsRouter = t.router({
  postExportsGraph: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(GraphExportRequestSchema) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(GraphExportResponseSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExportsResource: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(ResourceExportRequestSchema) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(ResourceExportResponseSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
