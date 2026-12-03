import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postRor1bCertificate = os.postRor1bCertificate.handler(async ({ input }) => { throw new Error('Not implemented') })
