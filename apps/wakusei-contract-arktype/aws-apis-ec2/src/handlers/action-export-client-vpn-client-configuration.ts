import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionExportClientVpnClientConfiguration =
  os.getActionExportClientVpnClientConfiguration.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionExportClientVpnClientConfiguration =
  os.postActionExportClientVpnClientConfiguration.handler(async ({ input }) => { throw new Error('Not implemented') })
