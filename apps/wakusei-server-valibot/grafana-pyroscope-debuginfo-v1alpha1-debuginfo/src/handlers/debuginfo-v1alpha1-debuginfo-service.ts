import { os } from '@orpc/server'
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

export const postDebuginfoV1alpha1DebuginfoServiceDeleteDebuginfo = os
  .route({
    method: 'POST',
    path: '/debuginfo.v1alpha1.DebuginfoService/DeleteDebuginfo',
    tags: ['debuginfo.v1alpha1.DebuginfoService'],
    summary: 'DeleteDebuginfo',
    successDescription: 'Success',
  })
  .input(DebuginfoV1alpha1DeleteDebuginfoRequestSchema)
  .output(DebuginfoV1alpha1DeleteDebuginfoResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDebuginfoV1alpha1DebuginfoServiceListDebuginfo = os
  .route({
    method: 'POST',
    path: '/debuginfo.v1alpha1.DebuginfoService/ListDebuginfo',
    tags: ['debuginfo.v1alpha1.DebuginfoService'],
    summary: 'ListDebuginfo',
    successDescription: 'Success',
  })
  .input(DebuginfoV1alpha1ListDebuginfoRequestSchema)
  .output(DebuginfoV1alpha1ListDebuginfoResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDebuginfoV1alpha1DebuginfoServiceShouldInitiateUpload = os
  .route({
    method: 'POST',
    path: '/debuginfo.v1alpha1.DebuginfoService/ShouldInitiateUpload',
    tags: ['debuginfo.v1alpha1.DebuginfoService'],
    summary: 'ShouldInitiateUpload',
    successDescription: 'Success',
  })
  .input(DebuginfoV1alpha1ShouldInitiateUploadRequestSchema)
  .output(DebuginfoV1alpha1ShouldInitiateUploadResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDebuginfoV1alpha1DebuginfoServiceUploadFinished = os
  .route({
    method: 'POST',
    path: '/debuginfo.v1alpha1.DebuginfoService/UploadFinished',
    tags: ['debuginfo.v1alpha1.DebuginfoService'],
    summary: 'UploadFinished',
    successDescription: 'Success',
  })
  .input(DebuginfoV1alpha1UploadFinishedRequestSchema)
  .output(DebuginfoV1alpha1UploadFinishedResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
