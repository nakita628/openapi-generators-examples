import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postRequestBodyPrimitiveExample = os.postRequestBodyPrimitiveExample.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putRequestBodyPrimitiveExample = os.putRequestBodyPrimitiveExample.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchRequestBodyPrimitiveExample = os.patchRequestBodyPrimitiveExample.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
