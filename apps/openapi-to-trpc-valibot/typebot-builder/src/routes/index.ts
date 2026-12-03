import { initTRPC } from '@trpc/server'
import { v1Router } from './v1'
import { typebotsRouter } from './typebots'
import { emailsRouter } from './emails'
import { mockRouter } from './mock'
import { s3Router } from './s3'
import { v3Router } from './v3'
import { credentialsRouter } from './credentials'
import { resendRouter } from './resend'
import { rootRouter } from './root'
import { stripeRouter } from './stripe'

const t = initTRPC.create()

export const appRouter = t.router({
  v1: v1Router,
  typebots: typebotsRouter,
  emails: emailsRouter,
  mock: mockRouter,
  s3: s3Router,
  v3: v3Router,
  credentials: credentialsRouter,
  resend: resendRouter,
  root: rootRouter,
  stripe: stripeRouter,
})
