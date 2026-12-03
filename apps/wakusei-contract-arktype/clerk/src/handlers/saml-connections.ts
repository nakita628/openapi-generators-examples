import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSamlConnections = os.getSamlConnections.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSamlConnections = os.postSamlConnections.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSamlConnectionsSamlConnectionId = os.getSamlConnectionsSamlConnectionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteSamlConnectionsSamlConnectionId =
  os.deleteSamlConnectionsSamlConnectionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchSamlConnectionsSamlConnectionId = os.patchSamlConnectionsSamlConnectionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
