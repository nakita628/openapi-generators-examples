import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  FoRequestDtoSchema,
  FoTransformRequestDtoSchema,
  ImageResponseDtoSchema,
  PdfConcatenationRequestDtoSchema,
  PdfResponseDtoSchema,
  PdfToImageRequestDtoSchema,
  PdfWriteStringRequestDtoSchema,
  WkHtmlToPdfRequestDtoSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiPdf: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiPdfPdfconcat: t.procedure
    .input(Schema.toStandardSchemaV1(PdfConcatenationRequestDtoSchema))
    .output(Schema.toStandardSchemaV1(PdfResponseDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPdfPdftoimage: t.procedure
    .input(Schema.toStandardSchemaV1(PdfToImageRequestDtoSchema))
    .output(Schema.toStandardSchemaV1(ImageResponseDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPdfPdfwritestring: t.procedure
    .input(Schema.toStandardSchemaV1(PdfWriteStringRequestDtoSchema))
    .output(Schema.toStandardSchemaV1(PdfResponseDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPdfWkhtmltopdf: t.procedure
    .input(Schema.toStandardSchemaV1(WkHtmlToPdfRequestDtoSchema))
    .output(Schema.toStandardSchemaV1(PdfResponseDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPdfXslfo: t.procedure
    .input(Schema.toStandardSchemaV1(FoRequestDtoSchema))
    .output(Schema.toStandardSchemaV1(PdfResponseDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPdfXslfowithtransform: t.procedure
    .input(Schema.toStandardSchemaV1(FoTransformRequestDtoSchema))
    .output(Schema.toStandardSchemaV1(PdfResponseDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
