import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postUtilsSortCollection = os.postUtilsSortCollection.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUtilsImport = os.postUtilsImport.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUtilsImportCollection = os.postUtilsImportCollection.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postUtilsExportCollection = os.postUtilsExportCollection.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postUtilsCacheClear = os.postUtilsCacheClear.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUtilsRandomString = os.getUtilsRandomString.handler(async ({ input }) => { throw new Error('Not implemented') })
