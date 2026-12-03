import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postHealthMaintenanceCanceled = os.postHealthMaintenanceCanceled.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
