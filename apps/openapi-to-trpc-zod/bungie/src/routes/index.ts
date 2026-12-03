import { initTRPC } from '@trpc/server'
import { AppRouter } from './app'
import { UserRouter } from './user'
import { ContentRouter } from './content'
import { ForumRouter } from './forum'
import { GroupV2Router } from './group-v2'
import { TokensRouter } from './tokens'
import { Destiny2Router } from './destiny2'
import { CommunityContentRouter } from './community-content'
import { TrendingRouter } from './trending'
import { FireteamRouter } from './fireteam'
import { SocialRouter } from './social'
import { GetAvailableLocalesRouter } from './get-available-locales'
import { SettingsRouter } from './settings'
import { UserSystemOverridesRouter } from './user-system-overrides'
import { GlobalAlertsRouter } from './global-alerts'

const t = initTRPC.create()

export const appRouter = t.router({
  App: AppRouter,
  User: UserRouter,
  Content: ContentRouter,
  Forum: ForumRouter,
  GroupV2: GroupV2Router,
  Tokens: TokensRouter,
  Destiny2: Destiny2Router,
  CommunityContent: CommunityContentRouter,
  Trending: TrendingRouter,
  Fireteam: FireteamRouter,
  Social: SocialRouter,
  GetAvailableLocales: GetAvailableLocalesRouter,
  Settings: SettingsRouter,
  UserSystemOverrides: UserSystemOverridesRouter,
  GlobalAlerts: GlobalAlertsRouter,
})
