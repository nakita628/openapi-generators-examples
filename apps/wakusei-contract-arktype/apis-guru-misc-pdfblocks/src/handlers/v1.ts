import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postV1AddPassword = os.postV1AddPassword.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1AddRestrictions = os.postV1AddRestrictions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1AddWatermarkImage = os.postV1AddWatermarkImage.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1AddWatermarkText = os.postV1AddWatermarkText.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ExtractPages = os.postV1ExtractPages.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1MergeDocuments = os.postV1MergeDocuments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1RemovePages = os.postV1RemovePages.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1RemovePassword = os.postV1RemovePassword.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1RemoveRestrictions = os.postV1RemoveRestrictions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1RemoveSignatures = os.postV1RemoveSignatures.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ReversePages = os.postV1ReversePages.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1RotatePages = os.postV1RotatePages.handler(async ({ input }) => { throw new Error('Not implemented') })
