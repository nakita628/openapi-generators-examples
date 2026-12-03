import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postVersionsPublishAnon = os.postVersionsPublishAnon.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getVersionsVersionIdExportFormat = os.getVersionsVersionIdExportFormat.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putVersionsVersionIdImport = os.putVersionsVersionIdImport.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postVersionsVersionIdPublish = os.postVersionsVersionIdPublish.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putVersionsVersionIdUnpublish = os.putVersionsVersionIdUnpublish.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
