import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postZipDownloads = os.postZipDownloads.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getZipDownloadsZipDownloadIdContent = os.getZipDownloadsZipDownloadIdContent.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getZipDownloadsZipDownloadIdStatus = os.getZipDownloadsZipDownloadIdStatus.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
