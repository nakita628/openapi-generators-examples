import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const deleteExportRealmExportId = os.deleteExportRealmExportId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getExportRealm = os.getExportRealm.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postExportRealm = os.postExportRealm.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getExportRealmConsents = os.getExportRealmConsents.handler(async ({ input }) => { throw new Error('Not implemented') })
