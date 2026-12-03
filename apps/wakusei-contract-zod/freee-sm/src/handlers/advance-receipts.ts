import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAdvanceReceipts = os.getAdvanceReceipts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAdvanceReceipts = os.postAdvanceReceipts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAdvanceReceiptsId = os.getAdvanceReceiptsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchAdvanceReceiptsId = os.patchAdvanceReceiptsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAdvanceReceiptsIdCancellation = os.postAdvanceReceiptsIdCancellation.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAdvanceReceiptsIdReduction = os.postAdvanceReceiptsIdReduction.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAdvanceReceiptsIdPeriodicReduction =
  os.postAdvanceReceiptsIdPeriodicReduction.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAdvanceReceiptsIdCollectionStatus = os.putAdvanceReceiptsIdCollectionStatus.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
