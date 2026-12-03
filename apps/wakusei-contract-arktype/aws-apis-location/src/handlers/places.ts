import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postPlacesV0Indexes = os.postPlacesV0Indexes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPlacesV0IndexesIndexName = os.getPlacesV0IndexesIndexName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deletePlacesV0IndexesIndexName = os.deletePlacesV0IndexesIndexName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchPlacesV0IndexesIndexName = os.patchPlacesV0IndexesIndexName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPlacesV0IndexesIndexNamePlacesPlaceId =
  os.getPlacesV0IndexesIndexNamePlacesPlaceId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPlacesV0ListIndexes = os.postPlacesV0ListIndexes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPlacesV0IndexesIndexNameSearchPosition =
  os.postPlacesV0IndexesIndexNameSearchPosition.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPlacesV0IndexesIndexNameSearchSuggestions =
  os.postPlacesV0IndexesIndexNameSearchSuggestions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPlacesV0IndexesIndexNameSearchText =
  os.postPlacesV0IndexesIndexNameSearchText.handler(async ({ input }) => { throw new Error('Not implemented') })
