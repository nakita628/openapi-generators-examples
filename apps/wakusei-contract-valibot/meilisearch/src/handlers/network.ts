import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getNetwork = os.getNetwork.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchNetwork = os.patchNetwork.handler(async ({ input }) => { throw new Error('Not implemented') })
