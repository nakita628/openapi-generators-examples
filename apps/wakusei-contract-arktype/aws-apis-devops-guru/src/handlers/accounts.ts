import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAccountsHealth = os.getAccountsHealth.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAccountsOverview = os.postAccountsOverview.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountsHealthResourceCollectionResourceCollectionType =
  os.getAccountsHealthResourceCollectionResourceCollectionType.handler(async ({ input }) => { throw new Error('Not implemented') })
