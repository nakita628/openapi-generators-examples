import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postIntegrations = os.postIntegrations.handler(async ({ input }) => { throw new Error('Not implemented') })
