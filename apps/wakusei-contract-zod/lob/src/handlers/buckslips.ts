import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getBuckslips = os.getBuckslips.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBuckslips = os.postBuckslips.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBuckslipsBuckslipId = os.getBuckslipsBuckslipId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteBuckslipsBuckslipId = os.deleteBuckslipsBuckslipId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchBuckslipsBuckslipId = os.patchBuckslipsBuckslipId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBuckslipsBuckslipIdOrders = os.getBuckslipsBuckslipIdOrders.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postBuckslipsBuckslipIdOrders = os.postBuckslipsBuckslipIdOrders.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
