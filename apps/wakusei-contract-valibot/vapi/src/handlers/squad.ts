import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSquad = os.getSquad.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSquad = os.postSquad.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSquadId = os.getSquadId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSquadId = os.deleteSquadId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchSquadId = os.patchSquadId.handler(async ({ input }) => { throw new Error('Not implemented') })
