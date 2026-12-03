import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeOrganizationsAccess = os.getActionDescribeOrganizationsAccess.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeOrganizationsAccess =
  os.postActionDescribeOrganizationsAccess.handler(async ({ input }) => { throw new Error('Not implemented') })
