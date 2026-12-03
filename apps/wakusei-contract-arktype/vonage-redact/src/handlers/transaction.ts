import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postTransaction = os.postTransaction.handler(async ({ input }) => { throw new Error('Not implemented') })
