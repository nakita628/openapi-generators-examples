import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getRatingsElo = os.getRatingsElo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRatingsSp = os.getRatingsSp.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRatingsSpConferences = os.getRatingsSpConferences.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRatingsSrs = os.getRatingsSrs.handler(async ({ input }) => { throw new Error('Not implemented') })
