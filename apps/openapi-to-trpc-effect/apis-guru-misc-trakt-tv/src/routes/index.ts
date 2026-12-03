import { initTRPC } from '@trpc/server'
import { calendarsRouter } from './calendars'
import { certificationsRouter } from './certifications'
import { checkinRouter } from './checkin'
import { commentsRouter } from './comments'
import { countriesRouter } from './countries'
import { genresRouter } from './genres'
import { languagesRouter } from './languages'
import { listsRouter } from './lists'
import { moviesRouter } from './movies'
import { networksRouter } from './networks'
import { oauthRouter } from './oauth'
import { peopleRouter } from './people'
import { recommendationsRouter } from './recommendations'
import { scrobbleRouter } from './scrobble'
import { searchRouter } from './search'
import { showsRouter } from './shows'
import { syncRouter } from './sync'
import { usersRouter } from './users'

const t = initTRPC.create()

export const appRouter = t.router({
  calendars: calendarsRouter,
  certifications: certificationsRouter,
  checkin: checkinRouter,
  comments: commentsRouter,
  countries: countriesRouter,
  genres: genresRouter,
  languages: languagesRouter,
  lists: listsRouter,
  movies: moviesRouter,
  networks: networksRouter,
  oauth: oauthRouter,
  people: peopleRouter,
  recommendations: recommendationsRouter,
  scrobble: scrobbleRouter,
  search: searchRouter,
  shows: showsRouter,
  sync: syncRouter,
  users: usersRouter,
})
