import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postFunctionFunctionName = os.postFunctionFunctionName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postFunctionFunctionNameNamespace = os.postFunctionFunctionNameNamespace.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
