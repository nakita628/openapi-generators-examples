import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCryptoV1Exchanges = os.getCryptoV1Exchanges.handler(async ({ input }) => { throw new Error('Not implemented') })
