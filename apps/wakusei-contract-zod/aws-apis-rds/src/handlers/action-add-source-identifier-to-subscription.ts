import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionAddSourceIdentifierToSubscription =
  os.getActionAddSourceIdentifierToSubscription.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionAddSourceIdentifierToSubscription =
  os.postActionAddSourceIdentifierToSubscription.handler(async ({ input }) => { throw new Error('Not implemented') })
