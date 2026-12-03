import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getMailboxProvidersStats = os.getMailboxProvidersStats.handler(async ({ input }) => { throw new Error('Not implemented') })
