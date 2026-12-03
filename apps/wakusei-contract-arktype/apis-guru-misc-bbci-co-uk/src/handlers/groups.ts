import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getGroupsPopularEpisodes = os.getGroupsPopularEpisodes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGroupsPidEpisodes = os.getGroupsPidEpisodes.handler(async ({ input }) => { throw new Error('Not implemented') })
