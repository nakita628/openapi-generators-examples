import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getClassificationInclusions = os.getClassificationInclusions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getClassificationInclusionsId = os.getClassificationInclusionsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
