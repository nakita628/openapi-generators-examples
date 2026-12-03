import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postAnythingImagePng = os.postAnythingImagePng.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAnythingMultipartFormdata = os.postAnythingMultipartFormdata.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putAnythingMultipartFormdata = os.putAnythingMultipartFormdata.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
