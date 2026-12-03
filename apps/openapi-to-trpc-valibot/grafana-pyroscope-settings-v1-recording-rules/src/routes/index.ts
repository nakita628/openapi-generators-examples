import { initTRPC } from '@trpc/server'
import { settingsV1RecordingRulesServiceRouter } from './settings-v1-recording-rules-service'

const t = initTRPC.create()

export const appRouter = t.router({
  settingsV1RecordingRulesService: settingsV1RecordingRulesServiceRouter,
})
