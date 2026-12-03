import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPeriodicSales = os.getPeriodicSales.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPeriodicSales = os.postPeriodicSales.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPeriodicSalesId = os.getPeriodicSalesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchPeriodicSalesId = os.patchPeriodicSalesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPeriodicSalesIdSalesEntries = os.getPeriodicSalesIdSalesEntries.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPeriodicSalesIdCancellation = os.postPeriodicSalesIdCancellation.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
