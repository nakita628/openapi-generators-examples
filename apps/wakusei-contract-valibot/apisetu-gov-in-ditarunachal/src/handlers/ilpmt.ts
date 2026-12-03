import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postIlpmtCertificate = os.postIlpmtCertificate.handler(async ({ input }) => { throw new Error('Not implemented') })
