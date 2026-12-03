import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postBroadcastNew = os.postBroadcastNew.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBroadcastBroadcastTournamentIdPlayers =
  os.getBroadcastBroadcastTournamentIdPlayers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBroadcastBroadcastTournamentIdPlayersPlayerId =
  os.getBroadcastBroadcastTournamentIdPlayersPlayerId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBroadcastBroadcastTournamentIdTeamsStandings =
  os.getBroadcastBroadcastTournamentIdTeamsStandings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBroadcastBroadcastTournamentIdEdit =
  os.postBroadcastBroadcastTournamentIdEdit.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBroadcastBroadcastTournamentIdNew =
  os.postBroadcastBroadcastTournamentIdNew.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBroadcastRoundBroadcastRoundIdEdit =
  os.postBroadcastRoundBroadcastRoundIdEdit.handler(async ({ input }) => { throw new Error('Not implemented') })
