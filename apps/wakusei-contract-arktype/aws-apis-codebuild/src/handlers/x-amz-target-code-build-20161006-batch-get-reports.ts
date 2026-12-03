import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetCodeBuild20161006BatchGetReports =
  os.postXAmzTargetCodeBuild20161006BatchGetReports.handler(async ({ input }) => { throw new Error('Not implemented') })
