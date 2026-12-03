import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const putAddon = os.putAddon.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAddon = os.deleteAddon.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAddonAddonKeyClientKey = os.getAddonAddonKeyClientKey.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
