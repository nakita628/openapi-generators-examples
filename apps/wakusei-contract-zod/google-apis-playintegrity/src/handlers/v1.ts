import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postV1PackageNameDecodeIntegrityToken =
  os.postV1PackageNameDecodeIntegrityToken.handler(async ({ input }) => { throw new Error('Not implemented') })
