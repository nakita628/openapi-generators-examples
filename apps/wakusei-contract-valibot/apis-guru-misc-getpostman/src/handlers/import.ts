import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postImportExported = os.postImportExported.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postImportOpenapi = os.postImportOpenapi.handler(async ({ input }) => { throw new Error('Not implemented') })
