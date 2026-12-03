import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getServices = os.getServices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getServicesAddonName = os.getServicesAddonName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getServicesAddonNameManifest = os.getServicesAddonNameManifest.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
