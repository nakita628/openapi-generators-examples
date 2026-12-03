import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postCtcerCertificate = os.postCtcerCertificate.handler(async ({ input }) => { throw new Error('Not implemented') })
