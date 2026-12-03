import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postFilesRevokePublicURL = os.postFilesRevokePublicURL.handler(async ({ input }) => { throw new Error('Not implemented') })
