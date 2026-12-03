import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const get20211031FunctionsFunctionNameUrl = os.get20211031FunctionsFunctionNameUrl.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const post20211031FunctionsFunctionNameUrl = os.post20211031FunctionsFunctionNameUrl.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const put20211031FunctionsFunctionNameUrl = os.put20211031FunctionsFunctionNameUrl.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const delete20211031FunctionsFunctionNameUrl =
  os.delete20211031FunctionsFunctionNameUrl.handler(async ({ input }) => { throw new Error('Not implemented') })
export const get20211031FunctionsFunctionNameUrls = os.get20211031FunctionsFunctionNameUrls.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
