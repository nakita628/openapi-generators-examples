import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getRacConnectionTokens = os.getRacConnectionTokens.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRacConnectionTokensConnectionTokenUuid =
  os.getRacConnectionTokensConnectionTokenUuid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putRacConnectionTokensConnectionTokenUuid =
  os.putRacConnectionTokensConnectionTokenUuid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteRacConnectionTokensConnectionTokenUuid =
  os.deleteRacConnectionTokensConnectionTokenUuid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchRacConnectionTokensConnectionTokenUuid =
  os.patchRacConnectionTokensConnectionTokenUuid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRacConnectionTokensConnectionTokenUuidUsedBy =
  os.getRacConnectionTokensConnectionTokenUuidUsedBy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRacDevices = os.getRacDevices.handler(async ({ input }) => { throw new Error('Not implemented') })
