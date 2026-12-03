import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postVersionV1VersionVersion = os.postVersionV1VersionVersion.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
