import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionRestoreAddressToClassic = os.getActionRestoreAddressToClassic.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionRestoreAddressToClassic = os.postActionRestoreAddressToClassic.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
