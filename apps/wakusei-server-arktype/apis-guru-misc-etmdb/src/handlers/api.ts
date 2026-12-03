import { os } from '@orpc/server'
import { type } from 'arktype'

export const getApiV1CinemaDetailSearchCinemaName = os
  .route({
    method: 'GET',
    path: '/api/v1/cinema-detail/search/{cinema_name}',
    tags: ['cinema-detail'],
    summary: 'Return cinema details search result',
    description:
      'Return cinema details search result\n\n### Response Class (Status 200)\n\n* __{cinema_name}__: Used as a key word to search cinemas,\n\nFor more details on how cinemas are listed [see here][ref].\n[ref]: https://etmdb.com/en/cinema-list/-updated_date',
  })
  .input(type({ cinema_name: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1CinemaScheduleSearchMovieTitle = os
  .route({
    method: 'GET',
    path: '/api/v1/cinema-schedule/search/{movie_title}',
    tags: ['cinema-schedule'],
    summary: 'Return cinema schedule search result',
    description:
      'Return cinema schedule search result\n\n### Response Class (Status 200)\n\n* __{movie_title}__: Used as a key word to search movie cast\n* You can use both Amharic or English charset/font to search\n\nFor more details about cinema schedule, check each cinema from the cinema list [see here][ref].\n[ref]: https://etmdb.com/en/movie-list/-updated_date',
  })
  .input(type({ movie_title: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1CinemaScheduleSearchallParam = os
  .route({
    method: 'GET',
    path: '/api/v1/cinema-schedule/searchall/{param}',
    tags: ['cinema-schedule'],
    summary: 'Return cinema schedule search result',
    description:
      'Return cinema schedule search result\n\n### Response Class (Status 200)\n__{param}__ argument can be\n* movie title\n* cinema name\n* cinema hall name or\n* cinema technology\n\nFor more details about cinema schedule, check each cinema from the cinema list [see here][ref].\n[ref]: https://etmdb.com/en/movie-list/-updated_date',
  })
  .input(type({ param: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1CinemaSheduleShowtimeSearchMovieTitle = os
  .route({
    method: 'GET',
    path: '/api/v1/cinema-shedule-showtime/search/{movie_title}',
    tags: ['cinema-shedule-showtime'],
    summary: 'Return cinema schedule and showtime search result',
    description:
      'Return cinema schedule and showtime search result\n\n### Response Class (Status 200)\n* __{movie_title}__: Used as a key word to search movie cast\n* You can use both Amharic or English charset/font to search\n\nFor more details about cinema schedule showtime, check each cinema from the cinema list [see here][ref].\n[ref]: https://etmdb.com/en/movie-list/-updated_date',
  })
  .input(type({ movie_title: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1CinemaSheduleShowtimeSearchallParam = os
  .route({
    method: 'GET',
    path: '/api/v1/cinema-shedule-showtime/searchall/{param}',
    tags: ['cinema-shedule-showtime'],
    summary: 'Return cinema schedule and showtime search result',
    description:
      'Return cinema schedule and showtime search result\n\n### Response Class (Status 200)\n__{param}__ argument can be\n* movie title\n* cinema name\n* cinema hall name\n* showtime starting date\n* showtime ending date or\n* cinema technology\n\nFor more details about cinema schedule, check each cinema from the cinema list [see here][ref].\n[ref]: https://etmdb.com/en/movie-list/-updated_date',
  })
  .input(type({ param: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1CinemaSearchId = os
  .route({
    method: 'GET',
    path: '/api/v1/cinema/search/{id}',
    tags: ['cinema'],
    summary: 'Return cinema search result',
    description:
      'Return cinema search result\n\n### Response Class (Status 200)\n\n* __{id}__: Used as a key to search cinemas,\n\nFor more details on how cinemas are listed [see here][ref].\n[ref]: https://etmdb.com/en/cinema-list/-updated_date',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1CompanyCreditsSearchMovieTitle = os
  .route({
    method: 'GET',
    path: '/api/v1/company-credits/search/{movie_title}',
    tags: ['company-credits'],
    summary: 'Return company credits search result',
    description:
      'Return company credits search result\n\n### Response Class (Status 200)\n\n* __{movie_title}__: Used as a key word to search company credits for the movie\n* You can use both Amharic or English charset/font to search\n\nFor more details on how company credits are listed [see here][ref].\n[ref]: https://etmdb.com/en/movie-list/-updated_date',
  })
  .input(type({ movie_title: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1CompanyCreditsSearchallParam = os
  .route({
    method: 'GET',
    path: '/api/v1/company-credits/searchall/{param}',
    tags: ['company-credits'],
    summary: 'Return company credits search result',
    description:
      'Return company credits search result\n\n### Response Class (Status 200)\n__{param}__ argument can be\n* company name\n* movie title or\n* company credit description (such as production, cinematography, etc)\n\nFor more details on how company credits are listed [see here][ref].\n[ref]: https://etmdb.com/en/company-list/company_name',
  })
  .input(type({ param: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1CompanySearchCompanyName = os
  .route({
    method: 'GET',
    path: '/api/v1/company/search/{company_name}',
    tags: ['company'],
    summary: 'Return company search result',
    description:
      'Return company search result\n\n### Response Class (Status 200)\n\n* __{company_name}__: Used as a key word to search companies,\n\nFor more details on how companies are listed [see here][ref].\n[ref]: https://etmdb.com/en/company-list/-updated_date',
  })
  .input(type({ company_name: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1FilmographyTypeSearchFilmographyDescription = os
  .route({
    method: 'GET',
    path: '/api/v1/filmography-type/search/{filmography_description}',
    tags: ['filmography-type'],
    summary: 'Return filmography type search result',
    description:
      'Return filmography type search result\n\n### Response Class (Status 200)\n\n* __{filmography_description}__: Used as a key word to search filmography types\n\nFor more details on how filmography types are listed [see here][ref].\n[ref]: https://etmdb.com/en/movie-list/-updated_date',
  })
  .input(type({ filmography_description: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1FilmographySearchMovieTitle = os
  .route({
    method: 'GET',
    path: '/api/v1/filmography/search/{movie_title}',
    tags: ['filmography'],
    summary: 'Return filmography search result',
    description:
      'Return filmography search result\n\n### Response Class (Status 200)\n\n* __{movie_title}__: Used as a key word to search movies\n* You can use both Amharic or English charset/font to search\n\nFor more details on how filmographies are listed [see here][ref].\n[ref]: https://etmdb.com/en/movie-list/-updated_date',
  })
  .input(type({ movie_title: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1FilmographySearchallParam = os
  .route({
    method: 'GET',
    path: '/api/v1/filmography/searchall/{param}',
    tags: ['filmography'],
    summary: 'Return filmography search result',
    description:
      'Return filmography search result\n\n### Response Class (Status 200)\n__{param}__ argument can be\n* artist first name\n* artist last name\n* artist username\n* movie title or\n* filmography description (such as director, actor, producer, etc)\n\nFor more details on how filmographies are listed [see here][ref].\n[ref]: https://etmdb.com/en/movie-list/-updated_date',
  })
  .input(type({ param: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1GenreTypeSearchGenreDescription = os
  .route({
    method: 'GET',
    path: '/api/v1/genre-type/search/{genre_description}',
    tags: ['genre-type'],
    summary: 'Return genre type search result',
    description:
      'Return genre type search result\n\n### Response Class (Status 200)\n\n* __{genre_description}__: Used as a key word to search genre types\n\nFor more details on how genre types are listed [see here][ref].\n[ref]: https://etmdb.com/en/movie-list/-updated_date',
  })
  .input(type({ genre_description: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1GenreSearchMovieTitle = os
  .route({
    method: 'GET',
    path: '/api/v1/genre/search/{movie_title}',
    tags: ['genre'],
    summary: 'Return movie genre search result',
    description:
      'Return movie genre search result\n\n### Response Class (Status 200)\n\n* __{movie_title}__: Used as a key word to search movie genres\n* You can use both Amharic or English charset/font to search\n\nFor more details on how movies are listed [see here][ref].\n[ref]: https://etmdb.com/en/movie-list/-updated_date',
  })
  .input(type({ movie_title: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1GenreSearchallMovieGenreType = os
  .route({
    method: 'GET',
    path: '/api/v1/genre/searchall/{movie_genre_type}',
    tags: ['genre'],
    summary: 'Return movie genre search result',
    description:
      'Return movie genre search result\n\n### Response Class (Status 200)\n\n* __{movie_genre_type}__: Used as a key word to search movie genres\n\nFor more details on how movies are listed [see here][ref].\n[ref]: https://etmdb.com/en/movie-list/-updated_date',
  })
  .input(type({ movie_genre_type: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1JobSearchJobTitle = os
  .route({
    method: 'GET',
    path: '/api/v1/job/search/{job_title}',
    tags: ['job'],
    summary: 'Return job details search result',
    description:
      'Return job details search result\n\n### Response Class (Status 200)\n\n* __{job_title}__: Used as a key word to search jobs,\n\nFor more details on how job are listed [see here][ref].\n[ref]: https://etmdb.com/en/job-list/-updated_date',
  })
  .input(type({ job_title: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1JobSearchallCompanyName = os
  .route({
    method: 'GET',
    path: '/api/v1/job/searchall/{company_name}',
    tags: ['job'],
    summary: 'Return job details search result',
    description:
      'Return job details search result\n\n### Response Class (Status 200)\n\n* __{company_name}__: Used as a key word to search jobs,\n\nFor more details on how job are listed [see here][ref].\n[ref]: https://etmdb.com/en/job-list/-updated_date',
  })
  .input(type({ company_name: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1MediaSearchMovieTitle = os
  .route({
    method: 'GET',
    path: '/api/v1/media/search/{movie_title}',
    tags: ['media'],
    summary: 'Return movie media search result',
    description:
      'Return movie media search result\n\n### Response Class (Status 200)\n\n* __{movie_title}__: Used as a key word to search media for movies\n* You can use both Amharic or English charset/font to search\n\nFor more details on how media is listed [see here][ref].\n[ref]: https://etmdb.com/en/movie-list/-updated_date',
  })
  .input(type({ movie_title: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1MediaSearchallUser = os
  .route({
    method: 'GET',
    path: '/api/v1/media/searchall/{user}',
    tags: ['media'],
    summary: 'Return cast media search result',
    description:
      'Return cast media search result\n\n### Response Class (Status 200)\n__{user}__ argument can be\n* artist first name\n* artist last name\n* artist username\n\nFor more details on how cast media is listed [see here][ref].\n[ref]: https://etmdb.com/en/cast-list/-updated_date',
  })
  .input(type({ user: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1MovieCastSearchMovieTitle = os
  .route({
    method: 'GET',
    path: '/api/v1/movie-cast/search/{movie_title}',
    tags: ['movie-cast'],
    summary: 'Return movie cast search result',
    description:
      'Return movie cast search result\n\n### Response Class (Status 200)\n\n* __{movie_title}__: Used as a key word to search movie cast\n* You can use both Amharic or English charset/font to search\n\nFor more details on how movie casts are listed [see here][ref].\n[ref]: https://etmdb.com/en/movie-list/-updated_date',
  })
  .input(type({ movie_title: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1MovieCastSearchallParam = os
  .route({
    method: 'GET',
    path: '/api/v1/movie-cast/searchall/{param}',
    tags: ['movie-cast'],
    summary: 'Return movie cast search result',
    description:
      'Return movie cast search result\n\n### Response Class (Status 200)\n__{param}__ argument can be\n* artist first name\n* artist last name\n* artist username\n* movie title or\n* character name\n\nFor more details on how movie casts are listed [see here][ref].\n[ref]: https://etmdb.com/en/movie-list/-updated_date',
  })
  .input(type({ param: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1MovieSearchMovieTitle = os
  .route({
    method: 'GET',
    path: '/api/v1/movie/search/{movie_title}',
    tags: ['movie'],
    summary: 'Return movie search result',
    description:
      'Return movie search result\n\n### Response Class (Status 200)\n\n* __{movie_title}__: Used as a key word to search movies\n* You can use both Amharic or English charset/font to search\n\nFor more details on how movies are listed [see here][ref].\n[ref]: https://etmdb.com/en/movie-list/-updated_date',
  })
  .input(type({ movie_title: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1NewsSearchTitle = os
  .route({
    method: 'GET',
    path: '/api/v1/news/search/{title}',
    tags: ['news'],
    summary: 'Return news or article search result',
    description:
      'Return news or article search result\n\n### Response Class (Status 200)\n\n* __{title}__: Used as a key word to search news and articles,\n\nFor more details on how news & articles are listed [see here][ref].\n[ref]: https://etmdb.com/en/news-list/-updated_date',
  })
  .input(type({ title: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1PeopleSearchUser = os
  .route({
    method: 'GET',
    path: '/api/v1/people/search/{user}',
    tags: ['people'],
    summary: 'Return cast search result',
    description:
      'Return cast search result\n\n### Response Class (Status 200)\n__{param}__ argument can be\n* artist first name\n* artist last name\n* artist username\n\nFor more details on how cast are listed [see here][ref].\n[ref]: https://etmdb.com/en/cast-list/-updated_date',
  })
  .input(type({ user: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ShowtimeSearchallParam = os
  .route({
    method: 'GET',
    path: '/api/v1/showtime/searchall/{param}',
    tags: ['showtime'],
    summary: 'Return showtime search result',
    description:
      'Return showtime search result\n\n### Response Class (Status 200)\n__{param}__ argument can be\n* show time or\n* day of the week [Mon=1, Tue=2, Wed=3, Thu=4, Fri=5, Sat=6, Sun=7]\n\nFor more details about showtime, check each cinema from the cinema list [see here][ref].\n[ref]: https://etmdb.com/en/movie-list/-updated_date',
  })
  .input(type({ param: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1WatchlistSearchMovieTitle = os
  .route({
    method: 'GET',
    path: '/api/v1/watchlist/search/{movie_title}',
    tags: ['watchlist'],
    summary: 'Return watchlist search result',
    description:
      'Return watchlist search result\n\n### Response Class (Status 200)\n\n* __{movie_title}__: Used as a key word to search movies on watchlist\n* You can use both Amharic or English charset/font to search\n\nFor more details on how watchlist are listed [see here][ref].\n[ref]: https://etmdb.com/en/movies/watchlist/id',
  })
  .input(type({ movie_title: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1WatchlistSearchallParam = os
  .route({
    method: 'GET',
    path: '/api/v1/watchlist/searchall/{param}',
    tags: ['watchlist'],
    summary: 'Return watchlist search result',
    description:
      'Return watchlist search result\n\n### Response Class (Status 200)\n__{param}__ argument can be\n* artist first name\n* artist last name\n* artist username\n* movie title or\n\nFor more details on how watchlist are listed [see here][ref].\n[ref]: https://etmdb.com/en/movies/watchlist/id',
  })
  .input(type({ param: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
