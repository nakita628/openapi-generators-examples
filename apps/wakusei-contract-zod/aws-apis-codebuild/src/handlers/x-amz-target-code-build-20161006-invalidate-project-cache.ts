import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetCodeBuild20161006InvalidateProjectCache =
  os.postXAmzTargetCodeBuild20161006InvalidateProjectCache.handler(async ({ input }) => { throw new Error('Not implemented') })
