import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postContract = os.postContract.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getContractId = os.getContractId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postContractId = os.postContractId.handler(async ({ input }) => { throw new Error('Not implemented') })
