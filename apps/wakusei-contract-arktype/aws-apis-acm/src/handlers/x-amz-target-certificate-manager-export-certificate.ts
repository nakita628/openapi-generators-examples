import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetCertificateManagerExportCertificate =
  os.postXAmzTargetCertificateManagerExportCertificate.handler(async ({ input }) => { throw new Error('Not implemented') })
