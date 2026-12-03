import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetMacieServiceAssociateS3Resources =
  os.postXAmzTargetMacieServiceAssociateS3Resources.handler(async ({ input }) => { throw new Error('Not implemented') })
