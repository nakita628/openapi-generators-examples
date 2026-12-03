import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getApiMessageMessageAnnunciatorCurrent =
  os.getApiMessageMessageAnnunciatorCurrent.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiMessageMessageAnnunciatorDate = os.getApiMessageMessageAnnunciatorDate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
