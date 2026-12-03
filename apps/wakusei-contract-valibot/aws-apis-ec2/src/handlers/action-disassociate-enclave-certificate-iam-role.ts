import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDisassociateEnclaveCertificateIamRole =
  os.getActionDisassociateEnclaveCertificateIamRole.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDisassociateEnclaveCertificateIamRole =
  os.postActionDisassociateEnclaveCertificateIamRole.handler(async ({ input }) => { throw new Error('Not implemented') })
