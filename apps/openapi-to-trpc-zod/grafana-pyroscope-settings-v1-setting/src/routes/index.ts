import { initTRPC } from '@trpc/server'
import { settingsV1SettingsServiceRouter } from './settings-v1-settings-service'

const t = initTRPC.create()

export const appRouter = t.router({ settingsV1SettingsService: settingsV1SettingsServiceRouter })
