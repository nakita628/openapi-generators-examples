import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getIssues = os.getIssues.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteIssues = os.deleteIssues.handler(async ({ input }) => { throw new Error('Not implemented') })
