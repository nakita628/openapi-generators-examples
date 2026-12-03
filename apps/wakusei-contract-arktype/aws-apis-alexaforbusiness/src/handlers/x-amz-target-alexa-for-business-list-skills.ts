import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAlexaForBusinessListSkills =
  os.postXAmzTargetAlexaForBusinessListSkills.handler(async ({ input }) => { throw new Error('Not implemented') })
