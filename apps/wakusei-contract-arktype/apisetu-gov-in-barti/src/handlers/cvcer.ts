import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postCvcerCertificate = os.postCvcerCertificate.handler(async ({ input }) => { throw new Error('Not implemented') })
