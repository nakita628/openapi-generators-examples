import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDownloadReportingDataJobIdentifier =
  os.getDownloadReportingDataJobIdentifier.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDownloadContentDataJobIdentifier = os.getDownloadContentDataJobIdentifier.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
