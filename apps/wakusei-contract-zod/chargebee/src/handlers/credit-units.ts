import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCreditUnits = os.getCreditUnits.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCreditUnits = os.postCreditUnits.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCreditUnitsCreditUnitIdArchiveCommand =
  os.postCreditUnitsCreditUnitIdArchiveCommand.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCreditUnitsCreditUnitId = os.postCreditUnitsCreditUnitId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCreditUnitsCreditUnitIdReactivateCommand =
  os.postCreditUnitsCreditUnitIdReactivateCommand.handler(async ({ input }) => { throw new Error('Not implemented') })
