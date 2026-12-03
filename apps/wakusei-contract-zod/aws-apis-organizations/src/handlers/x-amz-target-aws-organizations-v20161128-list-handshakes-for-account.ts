import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAWSOrganizationsV20161128ListHandshakesForAccount =
  os.postXAmzTargetAWSOrganizationsV20161128ListHandshakesForAccount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
