import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postOrganizationExports = os.postOrganizationExports.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOrganizationExportsOrganizationExportGid =
  os.getOrganizationExportsOrganizationExportGid.handler(async ({ input }) => { throw new Error('Not implemented') })
