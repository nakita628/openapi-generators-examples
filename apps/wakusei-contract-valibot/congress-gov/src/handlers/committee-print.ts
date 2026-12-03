import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCommitteePrint = os.getCommitteePrint.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCommitteePrintCongress = os.getCommitteePrintCongress.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCommitteePrintCongressChamber = os.getCommitteePrintCongressChamber.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCommitteePrintCongressChamberJacketNumber =
  os.getCommitteePrintCongressChamberJacketNumber.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCommitteePrintCongressChamberJacketNumberText =
  os.getCommitteePrintCongressChamberJacketNumberText.handler(async ({ input }) => { throw new Error('Not implemented') })
