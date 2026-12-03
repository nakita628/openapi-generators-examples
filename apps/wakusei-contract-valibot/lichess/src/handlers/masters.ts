import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getMasters = os.getMasters.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMastersPgnGameId = os.getMastersPgnGameId.handler(async ({ input }) => { throw new Error('Not implemented') })
