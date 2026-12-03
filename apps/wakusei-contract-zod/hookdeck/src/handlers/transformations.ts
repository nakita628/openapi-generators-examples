import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTransformations = os.getTransformations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTransformations = os.postTransformations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putTransformations = os.putTransformations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTransformationsId = os.getTransformationsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putTransformationsId = os.putTransformationsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteTransformationsId = os.deleteTransformationsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putTransformationsRun = os.putTransformationsRun.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTransformationsIdExecutions = os.getTransformationsIdExecutions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTransformationsIdExecutionsExecutionId =
  os.getTransformationsIdExecutionsExecutionId.handler(async ({ input }) => { throw new Error('Not implemented') })
