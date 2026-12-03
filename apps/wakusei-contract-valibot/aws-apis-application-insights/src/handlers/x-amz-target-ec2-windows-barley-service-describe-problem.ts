import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetEC2WindowsBarleyServiceDescribeProblem =
  os.postXAmzTargetEC2WindowsBarleyServiceDescribeProblem.handler(async ({ input }) => { throw new Error('Not implemented') })
