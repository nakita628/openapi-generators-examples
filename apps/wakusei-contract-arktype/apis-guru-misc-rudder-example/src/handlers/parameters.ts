import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getParameters = os.getParameters.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putParameters = os.putParameters.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getParametersParameterId = os.getParametersParameterId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postParametersParameterId = os.postParametersParameterId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteParametersParameterId = os.deleteParametersParameterId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
