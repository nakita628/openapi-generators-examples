import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDealerCarUkId = os.getDealerCarUkId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDealerCarId = os.getDealerCarId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDealerHeavyEquipmentId = os.getDealerHeavyEquipmentId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getDealerMotorcycleId = os.getDealerMotorcycleId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDealerRvId = os.getDealerRvId.handler(async ({ input }) => { throw new Error('Not implemented') })
