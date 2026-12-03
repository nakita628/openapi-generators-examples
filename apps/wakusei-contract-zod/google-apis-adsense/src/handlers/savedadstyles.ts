import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSavedadstyles = os.getSavedadstyles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSavedadstylesSavedAdStyleId = os.getSavedadstylesSavedAdStyleId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
