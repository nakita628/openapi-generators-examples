import { initTRPC } from '@trpc/server'
import { smsRouter } from './sms'
import { voiceRouter } from './voice'

const t = initTRPC.create()

export const appRouter = t.router({ sms: smsRouter, voice: voiceRouter })
