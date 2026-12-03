import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postEphemeris = os.postEphemeris.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEphemerisEphemerisId = os.getEphemerisEphemerisId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putEphemerisEphemerisId = os.putEphemerisEphemerisId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteEphemerisEphemerisId = os.deleteEphemerisEphemerisId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
