import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionGenerateOrganizationsAccessReport =
  os.getActionGenerateOrganizationsAccessReport.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionGenerateOrganizationsAccessReport =
  os.postActionGenerateOrganizationsAccessReport.handler(async ({ input }) => { throw new Error('Not implemented') })
