import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeImages = os.getActionDescribeImages.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDescribeImages = os.postActionDescribeImages.handler(async ({ input }) => { throw new Error('Not implemented') })
