import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionIndexDocuments = os.getActionIndexDocuments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionIndexDocuments = os.postActionIndexDocuments.handler(async ({ input }) => { throw new Error('Not implemented') })
