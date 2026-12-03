import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionGetFlowLogsIntegrationTemplate =
  os.getActionGetFlowLogsIntegrationTemplate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionGetFlowLogsIntegrationTemplate =
  os.postActionGetFlowLogsIntegrationTemplate.handler(async ({ input }) => { throw new Error('Not implemented') })
