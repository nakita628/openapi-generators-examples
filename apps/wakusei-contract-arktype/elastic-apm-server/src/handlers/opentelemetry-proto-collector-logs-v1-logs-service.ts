import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postOpentelemetryProtoCollectorLogsV1LogsServiceExport =
  os.postOpentelemetryProtoCollectorLogsV1LogsServiceExport.handler(async ({ input }) => { throw new Error('Not implemented') })
