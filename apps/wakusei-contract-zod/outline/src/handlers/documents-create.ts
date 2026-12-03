import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postDocumentsCreate = os.postDocumentsCreate.handler(async ({ input }) => { throw new Error('Not implemented') })
