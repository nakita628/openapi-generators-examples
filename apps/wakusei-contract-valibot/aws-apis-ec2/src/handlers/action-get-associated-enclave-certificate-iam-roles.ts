import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionGetAssociatedEnclaveCertificateIamRoles =
  os.getActionGetAssociatedEnclaveCertificateIamRoles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionGetAssociatedEnclaveCertificateIamRoles =
  os.postActionGetAssociatedEnclaveCertificateIamRoles.handler(async ({ input }) => { throw new Error('Not implemented') })
