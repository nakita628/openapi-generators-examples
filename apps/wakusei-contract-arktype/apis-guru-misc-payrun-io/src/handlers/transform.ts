import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTransformTransformDefinitionId = os.getTransformTransformDefinitionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putTransformTransformDefinitionId = os.putTransformTransformDefinitionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteTransformTransformDefinitionId = os.deleteTransformTransformDefinitionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
