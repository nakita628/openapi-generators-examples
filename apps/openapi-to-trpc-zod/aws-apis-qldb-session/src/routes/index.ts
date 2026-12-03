import { initTRPC } from '@trpc/server'
import { XAmzTargetQLDBSessionSendCommandRouter } from './x-amz-target-qldb-session-send-command'

const t = initTRPC.create()

export const appRouter = t.router({
  XAmzTargetQLDBSessionSendCommand: XAmzTargetQLDBSessionSendCommandRouter,
})
