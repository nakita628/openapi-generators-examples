import { initTRPC } from '@trpc/server'
import { notificatorRouter } from './notificator'
import { offerManagerRouter } from './offer-manager'
import { sellerRegisterRouter } from './seller-register'

const t = initTRPC.create()

export const appRouter = t.router({
  notificator: notificatorRouter,
  offerManager: offerManagerRouter,
  sellerRegister: sellerRegisterRouter,
})
