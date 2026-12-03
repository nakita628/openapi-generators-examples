import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getProcurements = os.getProcurements.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postProcurements = os.postProcurements.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getProcurementsId = os.getProcurementsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchProcurementsId = os.patchProcurementsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postProcurementsIdCancellation = os.postProcurementsIdCancellation.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putProcurementsIdPaymentStatus = os.putProcurementsIdPaymentStatus.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
