import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAwsProton20200720UpdateEnvironmentTemplateVersion =
  os.postXAmzTargetAwsProton20200720UpdateEnvironmentTemplateVersion.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
