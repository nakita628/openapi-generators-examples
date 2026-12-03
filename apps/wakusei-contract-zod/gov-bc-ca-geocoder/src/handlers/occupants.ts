import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getOccupantsAddressesOutputFormat = os.getOccupantsAddressesOutputFormat.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getOccupantsNearOutputFormat = os.getOccupantsNearOutputFormat.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getOccupantsNearestOutputFormat = os.getOccupantsNearestOutputFormat.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getOccupantsWithinOutputFormat = os.getOccupantsWithinOutputFormat.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getOccupantsOccupantIDOutputFormat = os.getOccupantsOccupantIDOutputFormat.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
