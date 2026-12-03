import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAWSOrganizationsV20161128RegisterDelegatedAdministrator =
  os.postXAmzTargetAWSOrganizationsV20161128RegisterDelegatedAdministrator.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
