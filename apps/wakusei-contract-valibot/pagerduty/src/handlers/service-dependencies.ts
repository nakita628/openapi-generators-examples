import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postServiceDependenciesAssociate = os.postServiceDependenciesAssociate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getServiceDependenciesBusinessServicesId =
  os.getServiceDependenciesBusinessServicesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postServiceDependenciesDisassociate = os.postServiceDependenciesDisassociate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getServiceDependenciesTechnicalServicesId =
  os.getServiceDependenciesTechnicalServicesId.handler(async ({ input }) => { throw new Error('Not implemented') })
