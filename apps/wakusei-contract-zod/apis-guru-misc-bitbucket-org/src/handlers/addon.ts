import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const putAddon = os.putAddon.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAddon = os.deleteAddon.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAddonLinkers = os.getAddonLinkers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAddonLinkersLinkerKey = os.getAddonLinkersLinkerKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAddonLinkersLinkerKeyValues = os.getAddonLinkersLinkerKeyValues.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAddonLinkersLinkerKeyValues = os.postAddonLinkersLinkerKeyValues.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putAddonLinkersLinkerKeyValues = os.putAddonLinkersLinkerKeyValues.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteAddonLinkersLinkerKeyValues = os.deleteAddonLinkersLinkerKeyValues.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAddonLinkersLinkerKeyValuesValueId =
  os.getAddonLinkersLinkerKeyValuesValueId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAddonLinkersLinkerKeyValuesValueId =
  os.deleteAddonLinkersLinkerKeyValuesValueId.handler(async ({ input }) => { throw new Error('Not implemented') })
