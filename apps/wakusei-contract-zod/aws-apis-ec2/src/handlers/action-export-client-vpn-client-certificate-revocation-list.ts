import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionExportClientVpnClientCertificateRevocationList =
  os.getActionExportClientVpnClientCertificateRevocationList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionExportClientVpnClientCertificateRevocationList =
  os.postActionExportClientVpnClientCertificateRevocationList.handler(async ({ input }) => { throw new Error('Not implemented') })
