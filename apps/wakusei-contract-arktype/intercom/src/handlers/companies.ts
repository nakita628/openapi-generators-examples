import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCompanies = os.getCompanies.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCompanies = os.postCompanies.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCompaniesCompanyId = os.getCompaniesCompanyId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putCompaniesCompanyId = os.putCompaniesCompanyId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteCompaniesCompanyId = os.deleteCompaniesCompanyId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCompaniesCompanyIdContacts = os.getCompaniesCompanyIdContacts.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCompaniesCompanyIdSegments = os.getCompaniesCompanyIdSegments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCompaniesCompanyIdNotes = os.getCompaniesCompanyIdNotes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCompaniesCompanyIdNotes = os.postCompaniesCompanyIdNotes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCompaniesSearch = os.postCompaniesSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCompaniesList = os.postCompaniesList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCompaniesScroll = os.getCompaniesScroll.handler(async ({ input }) => { throw new Error('Not implemented') })
