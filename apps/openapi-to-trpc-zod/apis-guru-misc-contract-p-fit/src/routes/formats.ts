import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
  getFormatsFormatId: t.procedure.input(z.object({ format_id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteFormatsFormatId: t.procedure.input(z.object({ format_id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchFormatsFormatId: t.procedure
    .input(
      z.object({
        format_id: z.string(),
        display_name: z.string().exactOptional(),
        document_types: z.array(DocumentTypeModelSchema).exactOptional(),
        labels: z.array(LabelModelSchema).exactOptional(),
        name: z.string().exactOptional(),
        separators: z.array(SectionModelSchema).default([]).exactOptional(),
        table_types: z.array(TableModelSchema).exactOptional(),
      }),
    )
    .output(FormatModelGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatsScopeTagFields: t.procedure
    .input(z.object({ scope: z.string() }))
    .output(TagFieldModelGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
