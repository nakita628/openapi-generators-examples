import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postDocumentsList = os.postDocumentsList.handler(async ({ input }) => { throw new Error('Not implemented') })
