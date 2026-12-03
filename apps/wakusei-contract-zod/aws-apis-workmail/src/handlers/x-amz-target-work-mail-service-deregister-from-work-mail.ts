import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetWorkMailServiceDeregisterFromWorkMail =
  os.postXAmzTargetWorkMailServiceDeregisterFromWorkMail.handler(async ({ input }) => { throw new Error('Not implemented') })
