import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getUploads = os.getUploads.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUploads = os.postUploads.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUploadsUplId = os.getUploadsUplId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteUploadsUplId = os.deleteUploadsUplId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchUploadsUplId = os.patchUploadsUplId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUploadsUplIdFile = os.postUploadsUplIdFile.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUploadsUplIdExports = os.postUploadsUplIdExports.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUploadsUplIdReport = os.getUploadsUplIdReport.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUploadsUplIdExportsExId = os.getUploadsUplIdExportsExId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
