import { initTRPC } from '@trpc/server'
import { userRouter } from './user'
import { attachmentPublicRouter } from './attachment-public'
import { avatarRouter } from './avatar'
import { deviceRouter } from './device'
import { deviceServerRouter } from './device-server'
import { healthCheckRouter } from './health-check'
import { installationRouter } from './installation'
import { userCompanyRouter } from './user-company'
import { paymentServiceProviderCredentialRouter } from './payment-service-provider-credential'
import { sandboxUserCompanyRouter } from './sandbox-user-company'
import { sandboxUserPersonRouter } from './sandbox-user-person'
import { serverErrorRouter } from './server-error'
import { sessionRouter } from './session'
import { sessionServerRouter } from './session-server'
import { userPaymentServiceProviderRouter } from './user-payment-service-provider'
import { userPersonRouter } from './user-person'

const t = initTRPC.create()

export const appRouter = t.router({
  user: userRouter,
  attachmentPublic: attachmentPublicRouter,
  avatar: avatarRouter,
  device: deviceRouter,
  deviceServer: deviceServerRouter,
  healthCheck: healthCheckRouter,
  installation: installationRouter,
  userCompany: userCompanyRouter,
  paymentServiceProviderCredential: paymentServiceProviderCredentialRouter,
  sandboxUserCompany: sandboxUserCompanyRouter,
  sandboxUserPerson: sandboxUserPersonRouter,
  serverError: serverErrorRouter,
  session: sessionRouter,
  sessionServer: sessionServerRouter,
  userPaymentServiceProvider: userPaymentServiceProviderRouter,
  userPerson: userPersonRouter,
})
