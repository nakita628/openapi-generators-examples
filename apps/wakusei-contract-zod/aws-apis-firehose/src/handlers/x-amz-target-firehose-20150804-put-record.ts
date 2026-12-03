import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetFirehose20150804PutRecord =
  os.postXAmzTargetFirehose20150804PutRecord.handler(async ({ input }) => { throw new Error('Not implemented') })
