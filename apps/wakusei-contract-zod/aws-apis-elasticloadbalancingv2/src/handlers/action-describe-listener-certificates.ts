import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeListenerCertificates =
  os.getActionDescribeListenerCertificates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDescribeListenerCertificates =
  os.postActionDescribeListenerCertificates.handler(async ({ input }) => { throw new Error('Not implemented') })
