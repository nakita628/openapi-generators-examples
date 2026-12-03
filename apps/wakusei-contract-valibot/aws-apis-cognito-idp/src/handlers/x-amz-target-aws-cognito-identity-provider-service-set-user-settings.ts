import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAWSCognitoIdentityProviderServiceSetUserSettings =
  os.postXAmzTargetAWSCognitoIdentityProviderServiceSetUserSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
