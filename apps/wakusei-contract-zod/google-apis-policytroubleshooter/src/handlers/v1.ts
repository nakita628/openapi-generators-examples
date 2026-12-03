import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postV1IamTroubleshoot = os.postV1IamTroubleshoot.handler(async ({ input }) => { throw new Error('Not implemented') })
