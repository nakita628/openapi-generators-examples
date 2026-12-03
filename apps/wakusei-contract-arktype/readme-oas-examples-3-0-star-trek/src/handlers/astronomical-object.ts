import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAstronomicalObject = os.getAstronomicalObject.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAstronomicalObjectSearch = os.getAstronomicalObjectSearch.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAstronomicalObjectSearch = os.postAstronomicalObjectSearch.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
