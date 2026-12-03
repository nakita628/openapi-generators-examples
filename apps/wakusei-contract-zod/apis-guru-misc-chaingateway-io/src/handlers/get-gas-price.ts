import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postGetGasPrice = os.postGetGasPrice.handler(async ({ input }) => { throw new Error('Not implemented') })
