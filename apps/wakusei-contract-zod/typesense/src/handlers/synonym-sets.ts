import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSynonymSets = os.getSynonymSets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSynonymSetsSynonymSetName = os.getSynonymSetsSynonymSetName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putSynonymSetsSynonymSetName = os.putSynonymSetsSynonymSetName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteSynonymSetsSynonymSetName = os.deleteSynonymSetsSynonymSetName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSynonymSetsSynonymSetNameItems = os.getSynonymSetsSynonymSetNameItems.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSynonymSetsSynonymSetNameItemsItemId =
  os.getSynonymSetsSynonymSetNameItemsItemId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSynonymSetsSynonymSetNameItemsItemId =
  os.putSynonymSetsSynonymSetNameItemsItemId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSynonymSetsSynonymSetNameItemsItemId =
  os.deleteSynonymSetsSynonymSetNameItemsItemId.handler(async ({ input }) => { throw new Error('Not implemented') })
