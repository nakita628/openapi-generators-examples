import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getIamOrganizationPolicy = os.getIamOrganizationPolicy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putIamOrganizationPolicy = os.putIamOrganizationPolicy.handler(async ({ input }) => { throw new Error('Not implemented') })
