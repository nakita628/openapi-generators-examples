import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTreaty = os.getTreaty.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTreatyCongress = os.getTreatyCongress.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTreatyCongressTreatyNumber = os.getTreatyCongressTreatyNumber.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTreatyCongressTreatyNumberTreatySuffix =
  os.getTreatyCongressTreatyNumberTreatySuffix.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTreatyCongressTreatyNumberActions = os.getTreatyCongressTreatyNumberActions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTreatyCongressTreatyNumberTreatySuffixActions =
  os.getTreatyCongressTreatyNumberTreatySuffixActions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTreatyCongressTreatyNumberCommittees =
  os.getTreatyCongressTreatyNumberCommittees.handler(async ({ input }) => { throw new Error('Not implemented') })
