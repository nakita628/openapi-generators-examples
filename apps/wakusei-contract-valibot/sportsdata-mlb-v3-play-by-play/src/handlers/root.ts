import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getFormatPlayByPlayGameid = os.getFormatPlayByPlayGameid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getFormatPlayByPlayDeltaDateMinutes = os.getFormatPlayByPlayDeltaDateMinutes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
