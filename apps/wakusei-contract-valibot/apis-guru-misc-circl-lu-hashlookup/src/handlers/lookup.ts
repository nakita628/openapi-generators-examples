import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getLookupMd5Md5 = os.getLookupMd5Md5.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLookupSha1Sha1 = os.getLookupSha1Sha1.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLookupSha256Sha256 = os.getLookupSha256Sha256.handler(async ({ input }) => { throw new Error('Not implemented') })
