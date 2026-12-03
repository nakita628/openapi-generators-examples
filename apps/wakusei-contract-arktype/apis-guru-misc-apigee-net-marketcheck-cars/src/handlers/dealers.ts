import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDealersCar = os.getDealersCar.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDealersCarUk = os.getDealersCarUk.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDealersHeavyEquipment = os.getDealersHeavyEquipment.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDealersMotorcycle = os.getDealersMotorcycle.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDealersRv = os.getDealersRv.handler(async ({ input }) => { throw new Error('Not implemented') })
