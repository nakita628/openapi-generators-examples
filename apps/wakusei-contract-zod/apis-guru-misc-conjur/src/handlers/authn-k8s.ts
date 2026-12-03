import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postAuthnK8sServiceIdInjectClientCert =
  os.postAuthnK8sServiceIdInjectClientCert.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAuthnK8sServiceIdAccountLoginAuthenticate =
  os.postAuthnK8sServiceIdAccountLoginAuthenticate.handler(async ({ input }) => { throw new Error('Not implemented') })
