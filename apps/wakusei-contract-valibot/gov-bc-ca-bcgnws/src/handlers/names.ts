import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getNamesChanges = os.getNamesChanges.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNamesDecisionsRecent = os.getNamesDecisionsRecent.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNamesDecisionsYear = os.getNamesDecisionsYear.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNamesInside = os.getNamesInside.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNamesNear = os.getNamesNear.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNamesNotOfficialSearch = os.getNamesNotOfficialSearch.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getNamesOfficialSearch = os.getNamesOfficialSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNamesSearch = os.getNamesSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNamesNameIdOutputFormat = os.getNamesNameIdOutputFormat.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
