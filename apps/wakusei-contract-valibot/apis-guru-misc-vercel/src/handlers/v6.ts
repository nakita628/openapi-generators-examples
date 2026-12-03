import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV6Deployments = os.getV6Deployments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV6DeploymentsIdFiles = os.getV6DeploymentsIdFiles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV6DeploymentsIdFilesFileId = os.getV6DeploymentsIdFilesFileId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV6DomainsDomain = os.deleteV6DomainsDomain.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV6DomainsDomainConfig = os.getV6DomainsDomainConfig.handler(async ({ input }) => { throw new Error('Not implemented') })
