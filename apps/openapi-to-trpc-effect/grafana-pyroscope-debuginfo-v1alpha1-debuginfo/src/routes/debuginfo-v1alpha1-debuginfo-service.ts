import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DebuginfoV1alpha1DeleteDebuginfoRequestSchema,
  DebuginfoV1alpha1DeleteDebuginfoResponseSchema,
  DebuginfoV1alpha1ListDebuginfoRequestSchema,
  DebuginfoV1alpha1ListDebuginfoResponseSchema,
  DebuginfoV1alpha1ShouldInitiateUploadRequestSchema,
  DebuginfoV1alpha1ShouldInitiateUploadResponseSchema,
  DebuginfoV1alpha1UploadFinishedRequestSchema,
  DebuginfoV1alpha1UploadFinishedResponseSchema,
} from '../components'

const t = initTRPC.create()

export const debuginfoV1alpha1DebuginfoServiceRouter = t.router({
  postDebuginfoV1alpha1DebuginfoServiceDeleteDebuginfo: t.procedure
    .input(Schema.toStandardSchemaV1(DebuginfoV1alpha1DeleteDebuginfoRequestSchema))
    .output(Schema.toStandardSchemaV1(DebuginfoV1alpha1DeleteDebuginfoResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDebuginfoV1alpha1DebuginfoServiceListDebuginfo: t.procedure
    .input(Schema.toStandardSchemaV1(DebuginfoV1alpha1ListDebuginfoRequestSchema))
    .output(Schema.toStandardSchemaV1(DebuginfoV1alpha1ListDebuginfoResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDebuginfoV1alpha1DebuginfoServiceShouldInitiateUpload: t.procedure
    .input(Schema.toStandardSchemaV1(DebuginfoV1alpha1ShouldInitiateUploadRequestSchema))
    .output(Schema.toStandardSchemaV1(DebuginfoV1alpha1ShouldInitiateUploadResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDebuginfoV1alpha1DebuginfoServiceUploadFinished: t.procedure
    .input(Schema.toStandardSchemaV1(DebuginfoV1alpha1UploadFinishedRequestSchema))
    .output(Schema.toStandardSchemaV1(DebuginfoV1alpha1UploadFinishedResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
