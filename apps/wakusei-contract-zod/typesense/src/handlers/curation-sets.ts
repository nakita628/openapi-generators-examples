import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCurationSets = os.getCurationSets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCurationSetsCurationSetName = os.getCurationSetsCurationSetName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putCurationSetsCurationSetName = os.putCurationSetsCurationSetName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteCurationSetsCurationSetName = os.deleteCurationSetsCurationSetName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCurationSetsCurationSetNameItems = os.getCurationSetsCurationSetNameItems.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCurationSetsCurationSetNameItemsItemId =
  os.getCurationSetsCurationSetNameItemsItemId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putCurationSetsCurationSetNameItemsItemId =
  os.putCurationSetsCurationSetNameItemsItemId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteCurationSetsCurationSetNameItemsItemId =
  os.deleteCurationSetsCurationSetNameItemsItemId.handler(async ({ input }) => { throw new Error('Not implemented') })
