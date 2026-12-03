import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postAddressImported = os.postAddressImported.handler(async ({ input }) => { throw new Error('Not implemented') })
