import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postV2ProvidersAddonMatomoResources = os.postV2ProvidersAddonMatomoResources.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV2ProvidersAddonMatomoResourcesMatomoId =
  os.deleteV2ProvidersAddonMatomoResourcesMatomoId.handler(async ({ input }) => { throw new Error('Not implemented') })
