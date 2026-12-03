import { initTRPC } from '@trpc/server'
import { analyticsRouter } from './analytics'
import { balanceRouter } from './balance'
import { contactsRouter } from './contacts'
import { hooksRouter } from './hooks'
import { lookupRouter } from './lookup'
import { pricingRouter } from './pricing'
import { smsRouter } from './sms'
import { statusRouter } from './status'
import { validateForVoiceRouter } from './validate-for-voice'
import { voiceRouter } from './voice'

const t = initTRPC.create()

export const appRouter = t.router({
  analytics: analyticsRouter,
  balance: balanceRouter,
  contacts: contactsRouter,
  hooks: hooksRouter,
  lookup: lookupRouter,
  pricing: pricingRouter,
  sms: smsRouter,
  status: statusRouter,
  validateForVoice: validateForVoiceRouter,
  voice: voiceRouter,
})
