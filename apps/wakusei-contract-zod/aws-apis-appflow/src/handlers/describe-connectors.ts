import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postDescribeConnectors = os.postDescribeConnectors.handler(async ({ input }) => { throw new Error('Not implemented') })
