import { initTRPC } from '@trpc/server'
import { AppRouter } from './app'
import { CommunityContentRouter } from './community-content'
import { ContentRouter } from './content'
import { Destiny2Router } from './destiny2'
import { FireteamRouter } from './fireteam'
import { ForumRouter } from './forum'
import { GetAvailableLocalesRouter } from './get-available-locales'
import { GlobalAlertsRouter } from './global-alerts'
import { GroupV2Router } from './group-v2'
import { SettingsRouter } from './settings'
import { SocialRouter } from './social'
import { TokensRouter } from './tokens'
import { TrendingRouter } from './trending'
import { UserRouter } from './user'
import { UserSystemOverridesRouter } from './user-system-overrides'

const t = initTRPC.create()

export const appRouter = t.router({
  App: AppRouter,
  CommunityContent: CommunityContentRouter,
  Content: ContentRouter,
  Destiny2: Destiny2Router,
  Fireteam: FireteamRouter,
  Forum: ForumRouter,
  GetAvailableLocales: GetAvailableLocalesRouter,
  GlobalAlerts: GlobalAlertsRouter,
  GroupV2: GroupV2Router,
  Settings: SettingsRouter,
  Social: SocialRouter,
  Tokens: TokensRouter,
  Trending: TrendingRouter,
  User: UserRouter,
  UserSystemOverrides: UserSystemOverridesRouter,
})
