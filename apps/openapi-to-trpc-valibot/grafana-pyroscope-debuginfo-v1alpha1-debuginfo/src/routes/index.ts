import { initTRPC } from '@trpc/server'
import { debuginfoV1alpha1DebuginfoServiceRouter } from './debuginfo-v1alpha1-debuginfo-service'

const t = initTRPC.create()

export const appRouter = t.router({
  debuginfoV1alpha1DebuginfoService: debuginfoV1alpha1DebuginfoServiceRouter,
})
