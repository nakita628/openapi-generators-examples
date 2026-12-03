import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAccounts = os.getAccounts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAccounts = os.postAccounts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAccounts = os.deleteAccounts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchAccounts = os.patchAccounts.handler(async ({ input }) => { throw new Error('Not implemented') })
