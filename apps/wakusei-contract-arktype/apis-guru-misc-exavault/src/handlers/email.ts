import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postEmailReferral = os.postEmailReferral.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postEmailWelcomeUsername = os.postEmailWelcomeUsername.handler(async ({ input }) => { throw new Error('Not implemented') })
