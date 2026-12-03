import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postDocumentsUsers = os.postDocumentsUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
