import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postAdminTeamsCreate = os.postAdminTeamsCreate.handler(async ({ input }) => { throw new Error('Not implemented') })
