import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postIssue = os.postIssue.handler(async ({ input }) => { throw new Error('Not implemented') })
