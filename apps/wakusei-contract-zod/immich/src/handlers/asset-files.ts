import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAssetFiles = os.getAssetFiles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAssetFilesId = os.getAssetFilesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAssetFilesId = os.deleteAssetFilesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAssetFilesIdDownload = os.getAssetFilesIdDownload.handler(async ({ input }) => { throw new Error('Not implemented') })
