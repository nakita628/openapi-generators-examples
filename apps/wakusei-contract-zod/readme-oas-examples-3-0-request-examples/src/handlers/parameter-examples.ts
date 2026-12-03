import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getParameterExamplesParam1Param2 = os.getParameterExamplesParam1Param2.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putParameterExamplesParam1Param2 = os.putParameterExamplesParam1Param2.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchParameterExamplesParam1Param2 = os.patchParameterExamplesParam1Param2.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
