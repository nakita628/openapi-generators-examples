import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDataV1Availability = os.getDataV1Availability.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDataV1ConstraintVariable = os.getDataV1ConstraintVariable.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getDataV1MapNew = os.getDataV1MapNew.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDataV1Values = os.getDataV1Values.handler(async ({ input }) => { throw new Error('Not implemented') })
