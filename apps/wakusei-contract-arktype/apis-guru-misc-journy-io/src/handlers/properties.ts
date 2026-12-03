import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPropertiesAccounts = os.getPropertiesAccounts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPropertiesUsers = os.getPropertiesUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
