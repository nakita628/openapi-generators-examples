import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postNtcerCertificate = os.postNtcerCertificate.handler(async ({ input }) => { throw new Error('Not implemented') })
