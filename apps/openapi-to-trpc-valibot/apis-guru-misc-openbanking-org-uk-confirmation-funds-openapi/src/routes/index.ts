import { initTRPC } from '@trpc/server'
import { fundsConfirmationConsentsRouter } from './funds-confirmation-consents'
import { fundsConfirmationsRouter } from './funds-confirmations'

const t = initTRPC.create()

export const appRouter = t.router({
  fundsConfirmationConsents: fundsConfirmationConsentsRouter,
  fundsConfirmations: fundsConfirmationsRouter,
})
