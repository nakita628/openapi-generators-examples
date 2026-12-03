import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getLawCongress = os.getLawCongress.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLawCongressLawType = os.getLawCongressLawType.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLawCongressLawTypeLawNumber = os.getLawCongressLawTypeLawNumber.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
