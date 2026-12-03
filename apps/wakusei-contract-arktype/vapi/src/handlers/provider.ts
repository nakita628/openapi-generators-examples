import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getProviderProviderResourceName = os.getProviderProviderResourceName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postProviderProviderResourceName = os.postProviderProviderResourceName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getProviderProviderResourceNameId = os.getProviderProviderResourceNameId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteProviderProviderResourceNameId = os.deleteProviderProviderResourceNameId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchProviderProviderResourceNameId = os.patchProviderProviderResourceNameId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
