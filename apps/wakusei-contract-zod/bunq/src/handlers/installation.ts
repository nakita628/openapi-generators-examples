import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getInstallation = os.getInstallation.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postInstallation = os.postInstallation.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getInstallationItemId = os.getInstallationItemId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getInstallationInstallationIDServerPublicKey =
  os.getInstallationInstallationIDServerPublicKey.handler(async ({ input }) => { throw new Error('Not implemented') })
