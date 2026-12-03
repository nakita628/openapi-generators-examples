import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCompanies = os.getCompanies.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCompanies = os.postCompanies.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCompaniesImport = os.postCompaniesImport.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchCompaniesLinkUnlinkId = os.patchCompaniesLinkUnlinkId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCompaniesId = os.getCompaniesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteCompaniesId = os.deleteCompaniesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchCompaniesId = os.patchCompaniesId.handler(async ({ input }) => { throw new Error('Not implemented') })
