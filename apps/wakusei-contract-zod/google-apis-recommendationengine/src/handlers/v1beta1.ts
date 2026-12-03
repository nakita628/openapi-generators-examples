import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1beta1Name = os.getV1beta1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1beta1Name = os.deleteV1beta1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1beta1Name = os.patchV1beta1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1beta1NameOperations = os.getV1beta1NameOperations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1beta1NamePredict = os.postV1beta1NamePredict.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1beta1ParentCatalogItems = os.getV1beta1ParentCatalogItems.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1beta1ParentCatalogItems = os.postV1beta1ParentCatalogItems.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1beta1ParentCatalogItemsImport = os.postV1beta1ParentCatalogItemsImport.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1beta1ParentCatalogs = os.getV1beta1ParentCatalogs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1beta1ParentPredictionApiKeyRegistrations =
  os.getV1beta1ParentPredictionApiKeyRegistrations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1beta1ParentPredictionApiKeyRegistrations =
  os.postV1beta1ParentPredictionApiKeyRegistrations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1beta1ParentUserEvents = os.getV1beta1ParentUserEvents.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1beta1ParentUserEventsCollect = os.getV1beta1ParentUserEventsCollect.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1beta1ParentUserEventsImport = os.postV1beta1ParentUserEventsImport.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1beta1ParentUserEventsPurge = os.postV1beta1ParentUserEventsPurge.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1beta1ParentUserEventsRejoin = os.postV1beta1ParentUserEventsRejoin.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1beta1ParentUserEventsWrite = os.postV1beta1ParentUserEventsWrite.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
