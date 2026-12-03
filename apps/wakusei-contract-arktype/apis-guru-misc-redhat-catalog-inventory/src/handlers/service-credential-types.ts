import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getServiceCredentialTypes = os.getServiceCredentialTypes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getServiceCredentialTypesId = os.getServiceCredentialTypesId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
