import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postApiMailServicePvtProvidersEmailProviderDkim =
  os.postApiMailServicePvtProvidersEmailProviderDkim.handler(async ({ input }) => { throw new Error('Not implemented') })
