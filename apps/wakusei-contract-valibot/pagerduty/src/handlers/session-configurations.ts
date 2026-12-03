import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSessionConfigurations = os.getSessionConfigurations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSessionConfigurations = os.putSessionConfigurations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSessionConfigurations = os.deleteSessionConfigurations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
