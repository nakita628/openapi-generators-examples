import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postRequestBodyFormDataExample = os.postRequestBodyFormDataExample.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
