import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getGatewayRequestLogsGatewayRequestLogLogId =
  os.getGatewayRequestLogsGatewayRequestLogLogId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGatewayRequestLogs = os.getGatewayRequestLogs.handler(async ({ input }) => { throw new Error('Not implemented') })
