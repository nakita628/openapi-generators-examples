import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSalesSchedules = os.getSalesSchedules.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSalesSchedulesId = os.getSalesSchedulesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSalesSchedulesId = os.deleteSalesSchedulesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchSalesSchedulesId = os.patchSalesSchedulesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSalesSchedulesIdActualization = os.postSalesSchedulesIdActualization.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
