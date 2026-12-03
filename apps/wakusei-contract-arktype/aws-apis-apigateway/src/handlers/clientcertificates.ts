import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getClientcertificatesClientcertificateId =
  os.getClientcertificatesClientcertificateId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteClientcertificatesClientcertificateId =
  os.deleteClientcertificatesClientcertificateId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchClientcertificatesClientcertificateId =
  os.patchClientcertificatesClientcertificateId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getClientcertificates = os.getClientcertificates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postClientcertificates = os.postClientcertificates.handler(async ({ input }) => { throw new Error('Not implemented') })
