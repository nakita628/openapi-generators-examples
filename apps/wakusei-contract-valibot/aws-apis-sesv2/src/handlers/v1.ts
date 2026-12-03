import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const putV1EmailIdentitiesEmailIdentityDkimSigning =
  os.putV1EmailIdentitiesEmailIdentityDkimSigning.handler(async ({ input }) => { throw new Error('Not implemented') })
