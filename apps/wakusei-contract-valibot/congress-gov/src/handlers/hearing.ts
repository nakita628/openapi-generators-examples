import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getHearing = os.getHearing.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getHearingCongress = os.getHearingCongress.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getHearingCongressChamber = os.getHearingCongressChamber.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getHearingCongressChamberJacketNumber =
  os.getHearingCongressChamberJacketNumber.handler(async ({ input }) => { throw new Error('Not implemented') })
