import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetWorkspacesServiceDescribeConnectionAliasPermissions =
  os.postXAmzTargetWorkspacesServiceDescribeConnectionAliasPermissions.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
