import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getHackathonsComingJson = os.getHackathonsComingJson.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getHackathonsIdJson = os.getHackathonsIdJson.handler(async ({ input }) => { throw new Error('Not implemented') })
