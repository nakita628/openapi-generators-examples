import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postTransactionstatus = os.postTransactionstatus.handler(async ({ input }) => { throw new Error('Not implemented') })
