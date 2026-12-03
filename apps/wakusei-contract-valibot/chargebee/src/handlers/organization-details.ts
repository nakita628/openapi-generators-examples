import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getOrganizationDetails = os.getOrganizationDetails.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOrganizationDetails = os.postOrganizationDetails.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOrganizationDetailsOrganizationDetailId =
  os.getOrganizationDetailsOrganizationDetailId.handler(async ({ input }) => { throw new Error('Not implemented') })
