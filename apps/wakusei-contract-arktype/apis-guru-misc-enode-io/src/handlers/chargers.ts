import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getChargers = os.getChargers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getChargersChargerId = os.getChargersChargerId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postChargersChargerIdCharging = os.postChargersChargerIdCharging.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
