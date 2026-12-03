import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getServiceLogsListFiles = os.getServiceLogsListFiles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getServiceLogsGetLogFilePath = os.getServiceLogsGetLogFilePath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
