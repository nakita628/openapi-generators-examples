import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDestinations = os.getDestinations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDestinations = os.postDestinations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putDestinations = os.putDestinations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDestinationsId = os.getDestinationsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putDestinationsId = os.putDestinationsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteDestinationsId = os.deleteDestinationsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putDestinationsIdDisable = os.putDestinationsIdDisable.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putDestinationsIdArchive = os.putDestinationsIdArchive.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putDestinationsIdEnable = os.putDestinationsIdEnable.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putDestinationsIdUnarchive = os.putDestinationsIdUnarchive.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
