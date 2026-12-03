import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postGraphsList = os.postGraphsList.handler(async ({ input }) => { throw new Error('Not implemented') })
