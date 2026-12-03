import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postTransferInstruments = os.postTransferInstruments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTransferInstrumentsId = os.getTransferInstrumentsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteTransferInstrumentsId = os.deleteTransferInstrumentsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchTransferInstrumentsId = os.patchTransferInstrumentsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
