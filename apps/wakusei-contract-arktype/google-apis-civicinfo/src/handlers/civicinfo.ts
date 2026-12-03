import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCivicinfoV2Divisions = os.getCivicinfoV2Divisions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCivicinfoV2Elections = os.getCivicinfoV2Elections.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCivicinfoV2Representatives = os.getCivicinfoV2Representatives.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCivicinfoV2RepresentativesOcdId = os.getCivicinfoV2RepresentativesOcdId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCivicinfoV2Voterinfo = os.getCivicinfoV2Voterinfo.handler(async ({ input }) => { throw new Error('Not implemented') })
