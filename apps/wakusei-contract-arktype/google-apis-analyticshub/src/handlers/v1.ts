import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1Name = os.getV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1Name = os.deleteV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1Name = os.patchV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NameSubscribe = os.postV1NameSubscribe.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1OrganizationDataExchanges = os.getV1OrganizationDataExchanges.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ParentDataExchanges = os.getV1ParentDataExchanges.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentDataExchanges = os.postV1ParentDataExchanges.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ParentListings = os.getV1ParentListings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentListings = os.postV1ParentListings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ResourceGetIamPolicy = os.postV1ResourceGetIamPolicy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ResourceSetIamPolicy = os.postV1ResourceSetIamPolicy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ResourceTestIamPermissions = os.postV1ResourceTestIamPermissions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
