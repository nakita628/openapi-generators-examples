import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1Attributes = os.getV1Attributes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Categories = os.getV1Categories.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1CategoriesBatchGet = os.getV1CategoriesBatchGet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ChainsSearch = os.getV1ChainsSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1GoogleLocationsSearch = os.postV1GoogleLocationsSearch.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1Name = os.getV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1Name = os.deleteV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1Name = os.patchV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NameAssociate = os.postV1NameAssociate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NameClearLocationAssociation = os.postV1NameClearLocationAssociation.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1NameGetGoogleUpdated = os.getV1NameGetGoogleUpdated.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ParentLocations = os.getV1ParentLocations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentLocations = os.postV1ParentLocations.handler(async ({ input }) => { throw new Error('Not implemented') })
