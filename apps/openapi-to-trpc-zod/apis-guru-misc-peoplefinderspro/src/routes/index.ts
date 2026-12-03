import { initTRPC } from '@trpc/server'
import { addressRouter } from './address'
import { contactRouter } from './contact'
import { emailRouter } from './email'
import { identityRouter } from './identity'
import { phoneRouter } from './phone'

const t = initTRPC.create()

export const appRouter = t.router({
  address: addressRouter,
  contact: contactRouter,
  email: emailRouter,
  identity: identityRouter,
  phone: phoneRouter,
})
