import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postV1p3beta1VideosAnnotate = os.postV1p3beta1VideosAnnotate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
