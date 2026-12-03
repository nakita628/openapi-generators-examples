import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetCodeBuild20161006ListProjects =
  os.postXAmzTargetCodeBuild20161006ListProjects.handler(async ({ input }) => { throw new Error('Not implemented') })
