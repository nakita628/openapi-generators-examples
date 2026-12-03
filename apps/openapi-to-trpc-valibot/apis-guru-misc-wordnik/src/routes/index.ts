import { initTRPC } from '@trpc/server'
import { wordJsonRouter } from './word-json'
import { wordsJsonRouter } from './words-json'

const t = initTRPC.create()

export const appRouter = t.router({ wordJson: wordJsonRouter, wordsJson: wordsJsonRouter })
