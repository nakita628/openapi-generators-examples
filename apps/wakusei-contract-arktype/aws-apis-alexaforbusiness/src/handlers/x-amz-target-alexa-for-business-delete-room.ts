import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAlexaForBusinessDeleteRoom =
  os.postXAmzTargetAlexaForBusinessDeleteRoom.handler(async ({ input }) => { throw new Error('Not implemented') })
