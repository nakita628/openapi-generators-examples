import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getBng2latlongEastingNorthing = os.getBng2latlongEastingNorthing.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
