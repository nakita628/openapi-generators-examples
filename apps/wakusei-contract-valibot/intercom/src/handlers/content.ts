import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postContentBulkActions = os.postContentBulkActions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getContentSearch = os.getContentSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
