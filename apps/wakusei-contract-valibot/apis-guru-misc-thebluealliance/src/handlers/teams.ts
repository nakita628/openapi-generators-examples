import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTeamsPageNum = os.getTeamsPageNum.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTeamsPageNumKeys = os.getTeamsPageNumKeys.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTeamsPageNumSimple = os.getTeamsPageNumSimple.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTeamsYearPageNum = os.getTeamsYearPageNum.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTeamsYearPageNumKeys = os.getTeamsYearPageNumKeys.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTeamsYearPageNumSimple = os.getTeamsYearPageNumSimple.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
