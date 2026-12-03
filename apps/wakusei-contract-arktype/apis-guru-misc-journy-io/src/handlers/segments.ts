import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSegmentsAccounts = os.getSegmentsAccounts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSegmentsUsers = os.getSegmentsUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
