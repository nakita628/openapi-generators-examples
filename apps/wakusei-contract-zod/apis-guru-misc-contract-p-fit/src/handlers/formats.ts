import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getFormats = os.getFormats.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postFormats = os.postFormats.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatsDocumentTypes = os.getFormatsDocumentTypes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatsFormatId = os.getFormatsFormatId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteFormatsFormatId = os.deleteFormatsFormatId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchFormatsFormatId = os.patchFormatsFormatId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatsScopeTagFields = os.getFormatsScopeTagFields.handler(async ({ input }) => { throw new Error('Not implemented') })
