import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postGicerCertificate = os.postGicerCertificate.handler(async ({ input }) => { throw new Error('Not implemented') })
