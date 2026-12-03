import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionImportClientVpnClientCertificateRevocationList =
  os.getActionImportClientVpnClientCertificateRevocationList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionImportClientVpnClientCertificateRevocationList =
  os.postActionImportClientVpnClientCertificateRevocationList.handler(async ({ input }) => { throw new Error('Not implemented') })
