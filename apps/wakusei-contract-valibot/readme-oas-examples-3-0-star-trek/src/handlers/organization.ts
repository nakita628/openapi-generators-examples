import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getOrganization = os.getOrganization.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOrganizationSearch = os.getOrganizationSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOrganizationSearch = os.postOrganizationSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
