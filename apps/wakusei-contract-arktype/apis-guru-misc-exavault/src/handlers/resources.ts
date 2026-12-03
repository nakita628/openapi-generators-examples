import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getResources = os.getResources.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postResources = os.postResources.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteResources = os.deleteResources.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postResourcesCompress = os.postResourcesCompress.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postResourcesCopy = os.postResourcesCopy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getResourcesDownload = os.getResourcesDownload.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postResourcesExtract = os.postResourcesExtract.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getResourcesList = os.getResourcesList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getResourcesListId = os.getResourcesListId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postResourcesMove = os.postResourcesMove.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getResourcesPreview = os.getResourcesPreview.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postResourcesUpload = os.postResourcesUpload.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getResourcesId = os.getResourcesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteResourcesId = os.deleteResourcesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchResourcesId = os.patchResourcesId.handler(async ({ input }) => { throw new Error('Not implemented') })
