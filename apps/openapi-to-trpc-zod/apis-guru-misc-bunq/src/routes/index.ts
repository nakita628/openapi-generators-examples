import { initTRPC } from '@trpc/server'
import { attachmentPublicRouter } from './attachment-public'
import { avatarRouter } from './avatar'
import { deviceRouter } from './device'
import { deviceServerRouter } from './device-server'
import { installationRouter } from './installation'
import { paymentServiceProviderCredentialRouter } from './payment-service-provider-credential'
import { placeLookupRouter } from './place-lookup'
import { sandboxUserCompanyRouter } from './sandbox-user-company'
import { sandboxUserPersonRouter } from './sandbox-user-person'
import { serverErrorRouter } from './server-error'
import { sessionServerRouter } from './session-server'
import { sessionRouter } from './session'
import { userRouter } from './user'
import { userCompanyRouter } from './user-company'
import { userPaymentServiceProviderRouter } from './user-payment-service-provider'
import { userPersonRouter } from './user-person'

const t = initTRPC.create()

export const appRouter = t.router({
  attachmentPublic: attachmentPublicRouter,
  avatar: avatarRouter,
  device: deviceRouter,
  deviceServer: deviceServerRouter,
  installation: installationRouter,
  paymentServiceProviderCredential: paymentServiceProviderCredentialRouter,
  placeLookup: placeLookupRouter,
  sandboxUserCompany: sandboxUserCompanyRouter,
  sandboxUserPerson: sandboxUserPersonRouter,
  serverError: serverErrorRouter,
  sessionServer: sessionServerRouter,
  session: sessionRouter,
  user: userRouter,
  userCompany: userCompanyRouter,
  userPaymentServiceProvider: userPaymentServiceProviderRouter,
  userPerson: userPersonRouter,
})
