import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionAssociateEnclaveCertificateIamRole =
  os.getActionAssociateEnclaveCertificateIamRole.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionAssociateEnclaveCertificateIamRole =
  os.postActionAssociateEnclaveCertificateIamRole.handler(async ({ input }) => { throw new Error('Not implemented') })
