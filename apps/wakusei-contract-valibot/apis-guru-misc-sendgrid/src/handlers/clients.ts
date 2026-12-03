import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getClientsStats = os.getClientsStats.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getClientsClientTypeStats = os.getClientsClientTypeStats.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
