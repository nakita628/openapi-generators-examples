import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getRidesPagePagePerPagePerPage = os.getRidesPagePagePerPagePerPage.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postRidesPagePagePerPagePerPage = os.postRidesPagePagePerPagePerPage.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
