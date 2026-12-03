import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  BusinessCardRecognitionResultSchema,
  FormRecognitionResultSchema,
  GetPageAngleResultSchema,
  ImageToLinesWithLocationResultSchema,
  ImageToTextResponseSchema,
  ImageToWordsWithLocationResultSchema,
  PdfToLinesWithLocationResultSchema,
  PdfToTextResponseSchema,
  PdfToWordsWithLocationResultSchema,
  PhotoToWordsWithLocationResultSchema,
  ReceiptRecognitionResultSchema,
} from '../components'

const t = initTRPC.create()

export const ocrRouter = t.router({
  postOcrImageToLinesWithLocation: t.procedure
    .output(ImageToLinesWithLocationResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcrImageToWordsWithLocation: t.procedure
    .output(ImageToWordsWithLocationResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcrImageToText: t.procedure.output(ImageToTextResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postOcrPdfToLinesWithLocation: t.procedure
    .output(PdfToLinesWithLocationResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcrPdfToWordsWithLocation: t.procedure
    .output(PdfToWordsWithLocationResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcrPdfToText: t.procedure.output(PdfToTextResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postOcrPhotoRecognizeBusinessCard: t.procedure
    .output(BusinessCardRecognitionResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcrPhotoRecognizeForm: t.procedure.output(FormRecognitionResultSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postOcrPhotoRecognizeFormAdvanced: t.procedure
    .output(FormRecognitionResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcrPhotoRecognizeReceipt: t.procedure.output(ReceiptRecognitionResultSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postOcrPhotoToWordsWithLocation: t.procedure
    .output(PhotoToWordsWithLocationResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcrPhotoToText: t.procedure.output(ImageToTextResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postOcrPreprocessingImageBinarize: t.procedure.output(v.string()).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postOcrPreprocessingImageBinarizeAdvanced: t.procedure.output(v.string()).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postOcrPreprocessingImageGetPageAngle: t.procedure
    .output(GetPageAngleResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcrPreprocessingImageUnrotate: t.procedure.output(v.string()).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postOcrPreprocessingImageUnrotateAdvanced: t.procedure.output(v.string()).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postOcrPreprocessingImageUnskew: t.procedure.output(v.string()).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postOcrReceiptsPhotoToCsv: t.procedure.output(v.object({})).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
