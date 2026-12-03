import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAdReportMetadata = os.getAdReportMetadata.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAdReportMetadataReportType = os.getAdReportMetadataReportType.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
