import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAccount = os.getAccount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchAccount = os.patchAccount.handler(async ({ input }) => { throw new Error('Not implemented') })
