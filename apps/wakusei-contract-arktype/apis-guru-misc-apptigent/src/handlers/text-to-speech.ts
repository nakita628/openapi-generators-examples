import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postTextToSpeech = os.postTextToSpeech.handler(async ({ input }) => { throw new Error('Not implemented') })
