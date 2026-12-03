import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postNotesConvert = os.postNotesConvert.handler(async ({ input }) => { throw new Error('Not implemented') })
