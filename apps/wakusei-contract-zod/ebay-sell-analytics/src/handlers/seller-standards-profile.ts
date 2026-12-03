import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSellerStandardsProfile = os.getSellerStandardsProfile.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSellerStandardsProfileProgramCycle =
  os.getSellerStandardsProfileProgramCycle.handler(async ({ input }) => { throw new Error('Not implemented') })
