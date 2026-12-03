import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getResourceProofsResPrfId = os.getResourceProofsResPrfId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchResourceProofsResPrfId = os.patchResourceProofsResPrfId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postResourceProofs = os.postResourceProofs.handler(async ({ input }) => { throw new Error('Not implemented') })
