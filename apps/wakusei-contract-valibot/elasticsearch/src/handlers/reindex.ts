import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postReindexTaskIdCancel = os.postReindexTaskIdCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getReindexTaskId = os.getReindexTaskId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getReindex = os.getReindex.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postReindex = os.postReindex.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postReindexTaskIdRethrottle = os.postReindexTaskIdRethrottle.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
