import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getProjectsUsers = os.getProjectsUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
