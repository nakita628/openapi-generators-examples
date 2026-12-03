import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAboutReleaseNotes = os.getAboutReleaseNotes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAboutVersion = os.getAboutVersion.handler(async ({ input }) => { throw new Error('Not implemented') })
