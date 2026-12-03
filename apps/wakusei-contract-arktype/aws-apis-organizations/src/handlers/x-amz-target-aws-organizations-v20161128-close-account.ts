import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAWSOrganizationsV20161128CloseAccount =
  os.postXAmzTargetAWSOrganizationsV20161128CloseAccount.handler(async ({ input }) => { throw new Error('Not implemented') })
