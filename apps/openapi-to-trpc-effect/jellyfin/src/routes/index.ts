import { initTRPC } from '@trpc/server'
import { SystemRouter } from './system'
import { AuthRouter } from './auth'
import { ArtistsRouter } from './artists'
import { AudioRouter } from './audio'
import { BackupRouter } from './backup'
import { BrandingRouter } from './branding'
import { ChannelsRouter } from './channels'
import { ClientLogRouter } from './client-log'
import { CollectionsRouter } from './collections'
import { webRouter } from './web'
import { DevicesRouter } from './devices'
import { DisplayPreferencesRouter } from './display-preferences'
import { EnvironmentRouter } from './environment'
import { ItemsRouter } from './items'
import { GenresRouter } from './genres'
import { MusicGenresRouter } from './music-genres'
import { PersonsRouter } from './persons'
import { StudiosRouter } from './studios'
import { UserImageRouter } from './user-image'
import { AlbumsRouter } from './albums'
import { PlaylistsRouter } from './playlists'
import { SongsRouter } from './songs'
import { UserItemsRouter } from './user-items'
import { LibrariesRouter } from './libraries'
import { LibraryRouter } from './library'
import { MoviesRouter } from './movies'
import { ShowsRouter } from './shows'
import { TrailersRouter } from './trailers'
import { LiveTvRouter } from './live-tv'
import { LocalizationRouter } from './localization'
import { ProvidersRouter } from './providers'
import { LiveStreamsRouter } from './live-streams'
import { PlaybackRouter } from './playback'
import { MediaSegmentsRouter } from './media-segments'
import { PackagesRouter } from './packages'
import { RepositoriesRouter } from './repositories'
import { SessionsRouter } from './sessions'
import { UserPlayedItemsRouter } from './user-played-items'
import { PluginsRouter } from './plugins'
import { QuickConnectRouter } from './quick-connect'
import { ScheduledTasksRouter } from './scheduled-tasks'
import { SearchRouter } from './search'
import { StartupRouter } from './startup'
import { FallbackFontRouter } from './fallback-font'
import { VideosRouter } from './videos'
import { SyncPlayRouter } from './sync-play'
import { GetUtcTimeRouter } from './get-utc-time'
import { UsersRouter } from './users'
import { UserFavoriteItemsRouter } from './user-favorite-items'
import { UserViewsRouter } from './user-views'
import { YearsRouter } from './years'

const t = initTRPC.create()

export const appRouter = t.router({
  System: SystemRouter,
  Auth: AuthRouter,
  Artists: ArtistsRouter,
  Audio: AudioRouter,
  Backup: BackupRouter,
  Branding: BrandingRouter,
  Channels: ChannelsRouter,
  ClientLog: ClientLogRouter,
  Collections: CollectionsRouter,
  web: webRouter,
  Devices: DevicesRouter,
  DisplayPreferences: DisplayPreferencesRouter,
  Environment: EnvironmentRouter,
  Items: ItemsRouter,
  Genres: GenresRouter,
  MusicGenres: MusicGenresRouter,
  Persons: PersonsRouter,
  Studios: StudiosRouter,
  UserImage: UserImageRouter,
  Albums: AlbumsRouter,
  Playlists: PlaylistsRouter,
  Songs: SongsRouter,
  UserItems: UserItemsRouter,
  Libraries: LibrariesRouter,
  Library: LibraryRouter,
  Movies: MoviesRouter,
  Shows: ShowsRouter,
  Trailers: TrailersRouter,
  LiveTv: LiveTvRouter,
  Localization: LocalizationRouter,
  Providers: ProvidersRouter,
  LiveStreams: LiveStreamsRouter,
  Playback: PlaybackRouter,
  MediaSegments: MediaSegmentsRouter,
  Packages: PackagesRouter,
  Repositories: RepositoriesRouter,
  Sessions: SessionsRouter,
  UserPlayedItems: UserPlayedItemsRouter,
  Plugins: PluginsRouter,
  QuickConnect: QuickConnectRouter,
  ScheduledTasks: ScheduledTasksRouter,
  Search: SearchRouter,
  Startup: StartupRouter,
  FallbackFont: FallbackFontRouter,
  Videos: VideosRouter,
  SyncPlay: SyncPlayRouter,
  GetUtcTime: GetUtcTimeRouter,
  Users: UsersRouter,
  UserFavoriteItems: UserFavoriteItemsRouter,
  UserViews: UserViewsRouter,
  Years: YearsRouter,
})
