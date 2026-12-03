import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const get20160819AccountSettings = os.get20160819AccountSettings.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
