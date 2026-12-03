import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postAsyncFunctionFunctionName = os.postAsyncFunctionFunctionName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAsyncFunctionFunctionNameNamespace =
  os.postAsyncFunctionFunctionNameNamespace.handler(async ({ input }) => { throw new Error('Not implemented') })
