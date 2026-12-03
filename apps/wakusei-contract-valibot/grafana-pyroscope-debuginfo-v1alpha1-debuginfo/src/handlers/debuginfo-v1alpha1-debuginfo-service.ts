import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postDebuginfoV1alpha1DebuginfoServiceDeleteDebuginfo =
  os.postDebuginfoV1alpha1DebuginfoServiceDeleteDebuginfo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDebuginfoV1alpha1DebuginfoServiceListDebuginfo =
  os.postDebuginfoV1alpha1DebuginfoServiceListDebuginfo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDebuginfoV1alpha1DebuginfoServiceShouldInitiateUpload =
  os.postDebuginfoV1alpha1DebuginfoServiceShouldInitiateUpload.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDebuginfoV1alpha1DebuginfoServiceUploadFinished =
  os.postDebuginfoV1alpha1DebuginfoServiceUploadFinished.handler(async ({ input }) => { throw new Error('Not implemented') })
