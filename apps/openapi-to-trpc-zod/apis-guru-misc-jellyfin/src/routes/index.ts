import { initTRPC } from '@trpc/server'
import { AlbumsRouter } from './albums'
import { ArtistsRouter } from './artists'
import { AudioRouter } from './audio'
import { AuthRouter } from './auth'
import { BrandingRouter } from './branding'
import { ChannelsRouter } from './channels'
import { CollectionsRouter } from './collections'
import { DevicesRouter } from './devices'
import { DisplayPreferencesRouter } from './display-preferences'
import { DlnaRouter } from './dlna'
import { EnvironmentRouter } from './environment'
import { FallbackFontRouter } from './fallback-font'
import { GenresRouter } from './genres'
import { GetUtcTimeRouter } from './get-utc-time'
import { ImagesRouter } from './images'
import { ItemsRouter } from './items'
import { LibrariesRouter } from './libraries'
import { LibraryRouter } from './library'
import { LiveStreamsRouter } from './live-streams'
import { LiveTvRouter } from './live-tv'
import { LocalizationRouter } from './localization'
import { MoviesRouter } from './movies'
import { MusicGenresRouter } from './music-genres'
import { NotificationsRouter } from './notifications'
import { PackagesRouter } from './packages'
import { PersonsRouter } from './persons'
import { PlaybackRouter } from './playback'
import { PlaylistsRouter } from './playlists'
import { PluginsRouter } from './plugins'
import { ProvidersRouter } from './providers'
import { QuickConnectRouter } from './quick-connect'
import { RepositoriesRouter } from './repositories'
import { ScheduledTasksRouter } from './scheduled-tasks'
import { SearchRouter } from './search'
import { SessionsRouter } from './sessions'
import { ShowsRouter } from './shows'
import { SongsRouter } from './songs'
import { StartupRouter } from './startup'
import { StudiosRouter } from './studios'
import { SyncPlayRouter } from './sync-play'
import { SystemRouter } from './system'
import { TrailersRouter } from './trailers'
import { UsersRouter } from './users'
import { VideosRouter } from './videos'
import { YearsRouter } from './years'
import { webRouter } from './web'

const t = initTRPC.create()

export const appRouter = t.router({
  Albums: AlbumsRouter,
  Artists: ArtistsRouter,
  Audio: AudioRouter,
  Auth: AuthRouter,
  Branding: BrandingRouter,
  Channels: ChannelsRouter,
  Collections: CollectionsRouter,
  Devices: DevicesRouter,
  DisplayPreferences: DisplayPreferencesRouter,
  Dlna: DlnaRouter,
  Environment: EnvironmentRouter,
  FallbackFont: FallbackFontRouter,
  Genres: GenresRouter,
  GetUtcTime: GetUtcTimeRouter,
  Images: ImagesRouter,
  Items: ItemsRouter,
  Libraries: LibrariesRouter,
  Library: LibraryRouter,
  LiveStreams: LiveStreamsRouter,
  LiveTv: LiveTvRouter,
  Localization: LocalizationRouter,
  Movies: MoviesRouter,
  MusicGenres: MusicGenresRouter,
  Notifications: NotificationsRouter,
  Packages: PackagesRouter,
  Persons: PersonsRouter,
  Playback: PlaybackRouter,
  Playlists: PlaylistsRouter,
  Plugins: PluginsRouter,
  Providers: ProvidersRouter,
  QuickConnect: QuickConnectRouter,
  Repositories: RepositoriesRouter,
  ScheduledTasks: ScheduledTasksRouter,
  Search: SearchRouter,
  Sessions: SessionsRouter,
  Shows: ShowsRouter,
  Songs: SongsRouter,
  Startup: StartupRouter,
  Studios: StudiosRouter,
  SyncPlay: SyncPlayRouter,
  System: SystemRouter,
  Trailers: TrailersRouter,
  Users: UsersRouter,
  Videos: VideosRouter,
  Years: YearsRouter,
  web: webRouter,
})
