import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAquifers = os.getAquifers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAquifersNames = os.getAquifersNames.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAquifersAquiferId = os.getAquifersAquiferId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAquifersAquiferIdFiles = os.getAquifersAquiferIdFiles.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
