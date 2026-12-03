import { oc } from '@orpc/contract'
import {
  DebuginfoV1alpha1DeleteDebuginfoRequestSchema,
  DebuginfoV1alpha1DeleteDebuginfoResponseSchema,
  DebuginfoV1alpha1ListDebuginfoRequestSchema,
  DebuginfoV1alpha1ListDebuginfoResponseSchema,
  DebuginfoV1alpha1ShouldInitiateUploadRequestSchema,
  DebuginfoV1alpha1ShouldInitiateUploadResponseSchema,
  DebuginfoV1alpha1UploadFinishedRequestSchema,
  DebuginfoV1alpha1UploadFinishedResponseSchema,
} from './components'

export const contract = {
  postDebuginfoV1alpha1DebuginfoServiceDeleteDebuginfo: oc
    .route({
      method: 'POST',
      path: '/debuginfo.v1alpha1.DebuginfoService/DeleteDebuginfo',
      tags: ['debuginfo.v1alpha1.DebuginfoService'],
      summary: 'DeleteDebuginfo',
      successDescription: 'Success',
    })
    .input(DebuginfoV1alpha1DeleteDebuginfoRequestSchema)
    .output(DebuginfoV1alpha1DeleteDebuginfoResponseSchema),
  postDebuginfoV1alpha1DebuginfoServiceListDebuginfo: oc
    .route({
      method: 'POST',
      path: '/debuginfo.v1alpha1.DebuginfoService/ListDebuginfo',
      tags: ['debuginfo.v1alpha1.DebuginfoService'],
      summary: 'ListDebuginfo',
      successDescription: 'Success',
    })
    .input(DebuginfoV1alpha1ListDebuginfoRequestSchema)
    .output(DebuginfoV1alpha1ListDebuginfoResponseSchema),
  postDebuginfoV1alpha1DebuginfoServiceShouldInitiateUpload: oc
    .route({
      method: 'POST',
      path: '/debuginfo.v1alpha1.DebuginfoService/ShouldInitiateUpload',
      tags: ['debuginfo.v1alpha1.DebuginfoService'],
      summary: 'ShouldInitiateUpload',
      successDescription: 'Success',
    })
    .input(DebuginfoV1alpha1ShouldInitiateUploadRequestSchema)
    .output(DebuginfoV1alpha1ShouldInitiateUploadResponseSchema),
  postDebuginfoV1alpha1DebuginfoServiceUploadFinished: oc
    .route({
      method: 'POST',
      path: '/debuginfo.v1alpha1.DebuginfoService/UploadFinished',
      tags: ['debuginfo.v1alpha1.DebuginfoService'],
      summary: 'UploadFinished',
      successDescription: 'Success',
    })
    .input(DebuginfoV1alpha1UploadFinishedRequestSchema)
    .output(DebuginfoV1alpha1UploadFinishedResponseSchema),
}
