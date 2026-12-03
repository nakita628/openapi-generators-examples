import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPlayers = os.getPlayers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPlayers = os.postPlayers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPlayersPlayerId = os.getPlayersPlayerId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deletePlayersPlayerId = os.deletePlayersPlayerId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchPlayersPlayerId = os.patchPlayersPlayerId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPlayersPlayerIdLogo = os.postPlayersPlayerIdLogo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deletePlayersPlayerIdLogo = os.deletePlayersPlayerIdLogo.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
