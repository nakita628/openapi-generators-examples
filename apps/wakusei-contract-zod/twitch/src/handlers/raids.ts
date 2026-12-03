import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postRaids = os.postRaids.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteRaids = os.deleteRaids.handler(async ({ input }) => { throw new Error('Not implemented') })
