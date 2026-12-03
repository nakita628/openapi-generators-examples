import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCmsSiteSearch202609IndexedDataContentId =
  os.getCmsSiteSearch202609IndexedDataContentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCmsSiteSearch202609Search = os.getCmsSiteSearch202609Search.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
