import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetWorkMailServiceDeleteOrganization =
  os.postXAmzTargetWorkMailServiceDeleteOrganization.handler(async ({ input }) => { throw new Error('Not implemented') })
