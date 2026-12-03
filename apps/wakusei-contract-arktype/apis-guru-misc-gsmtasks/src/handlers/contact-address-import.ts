import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getContactAddressImport = os.getContactAddressImport.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postContactAddressImport = os.postContactAddressImport.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getContactAddressImportId = os.getContactAddressImportId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
