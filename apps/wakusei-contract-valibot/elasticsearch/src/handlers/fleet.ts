import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getFleetFleetMsearch = os.getFleetFleetMsearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postFleetFleetMsearch = os.postFleetFleetMsearch.handler(async ({ input }) => { throw new Error('Not implemented') })
