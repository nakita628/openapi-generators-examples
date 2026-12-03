import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionGetOrganizationsAccessReport =
  os.getActionGetOrganizationsAccessReport.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionGetOrganizationsAccessReport =
  os.postActionGetOrganizationsAccessReport.handler(async ({ input }) => { throw new Error('Not implemented') })
