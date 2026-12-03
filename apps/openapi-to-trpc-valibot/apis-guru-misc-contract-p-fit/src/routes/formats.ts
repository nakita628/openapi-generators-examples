import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DocumentTypeModelGetSchema,
  DocumentTypeModelSchema,
  FormatModelGetSchema,
  FormatModelPostSchema,
  LabelModelSchema,
  SectionModelSchema,
  TableModelSchema,
  TagFieldModelGetSchema,
} from '../components'

const t = initTRPC.create()

export const formatsRouter = t.router({
  getFormats: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postFormats: t.procedure.input(FormatModelPostSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getFormatsDocumentTypes: t.procedure.output(DocumentTypeModelGetSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getFormatsFormatId: t.procedure.input(v.object({ format_id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteFormatsFormatId: t.procedure.input(v.object({ format_id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchFormatsFormatId: t.procedure
    .input(
      v.object({
        format_id: v.string(),
        display_name: v.optional(v.string()),
        document_types: v.optional(v.array(DocumentTypeModelSchema)),
        labels: v.optional(v.array(LabelModelSchema)),
        name: v.optional(v.string()),
        separators: v.optional(v.array(SectionModelSchema), []),
        table_types: v.optional(v.array(TableModelSchema)),
      }),
    )
    .output(FormatModelGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatsScopeTagFields: t.procedure
    .input(v.object({ scope: v.string() }))
    .output(TagFieldModelGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
