import { initTRPC } from '@trpc/server'
import { authRouter } from './auth'
import { patientRouter } from './patient'
import { patientmanagementRouter } from './patientmanagement'
import { userRouter } from './user'

const t = initTRPC.create()

export const appRouter = t.router({
  auth: authRouter,
  patient: patientRouter,
  patientmanagement: patientmanagementRouter,
  user: userRouter,
})
