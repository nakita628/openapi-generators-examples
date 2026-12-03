import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getBlockchain = os.getBlockchain.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBlockchainId = os.getBlockchainId.handler(async ({ input }) => { throw new Error('Not implemented') })
