import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getConfiguredNetworks = os.getConfiguredNetworks.handler(async ({ input }) => { throw new Error('Not implemented') })
