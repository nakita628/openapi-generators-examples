import { oc } from '@orpc/contract'
import { type } from 'arktype'

export const contract = {
  get3Authentication: oc
    .route({
      method: 'GET',
      path: '/3/authentication',
      summary: 'Validate Key',
      description: "Test your API Key to see if it's valid.",
      successDescription: '200',
    })
    .output(
      type({
        'success?': 'boolean',
        'status_code?': 'number.integer',
        'status_message?': 'string',
      }),
    ),
  get3AccountAccountId: oc
    .route({
      method: 'GET',
      path: '/3/account/{account_id}',
      summary: 'Details',
      description: 'Get the public details of an account on TMDB.',
      successDescription: '200',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'session_id?': type('string'),
      }),
    )
    .output(
      type({
        'avatar?': type({
          'gravatar?': type({ 'hash?': 'string' }),
          'tmdb?': type({ 'avatar_path?': 'string' }),
        }),
        'id?': 'number.integer',
        'iso_639_1?': 'string',
        'iso_3166_1?': 'string',
        'name?': 'string',
        'include_adult?': 'boolean',
        'username?': 'string',
      }),
    ),
  post3AccountAccountIdFavorite: oc
    .route({
      method: 'POST',
      path: '/3/account/{account_id}/favorite',
      summary: 'Add Favorite',
      description: 'Mark a movie or TV show as a favourite.',
      successDescription: '200',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'session_id?': type('string'),
        RAW_BODY: type('string'),
      }),
    )
    .output(type({ 'status_code?': 'number.integer', 'status_message?': 'string' })),
  post3AccountAccountIdWatchlist: oc
    .route({
      method: 'POST',
      path: '/3/account/{account_id}/watchlist',
      summary: 'Add To Watchlist',
      description: 'Add a movie or TV show to your watchlist.',
      successDescription: '200',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'session_id?': type('string'),
        RAW_BODY: type('string'),
      }),
    )
    .output(type({ 'status_code?': 'number.integer', 'status_message?': 'string' })),
  get3AccountAccountIdFavoriteMovies: oc
    .route({
      method: 'GET',
      path: '/3/account/{account_id}/favorite/movies',
      summary: 'Favorite Movies',
      description: 'Get a users list of favourite movies.',
      successDescription: '200',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'language?': type('string'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'session_id?': type('string'),
        'sort_by?': type("'created_at.asc' | 'created_at.desc'"),
      }),
    )
    .output(
      type({
        'page?': 'number.integer',
        'results?': type(
          type({
            'adult?': 'boolean',
            'backdrop_path?': 'string',
            'genre_ids?': 'number.integer[]',
            'id?': 'number.integer',
            'original_language?': 'string',
            'original_title?': 'string',
            'overview?': 'string',
            'popularity?': 'number',
            'poster_path?': 'string',
            'release_date?': 'string',
            'title?': 'string',
            'video?': 'boolean',
            'vote_average?': 'number',
            'vote_count?': 'number.integer',
          }),
        ).array(),
        'total_pages?': 'number.integer',
        'total_results?': 'number.integer',
      }),
    ),
  get3AccountAccountIdFavoriteTv: oc
    .route({
      method: 'GET',
      path: '/3/account/{account_id}/favorite/tv',
      summary: 'Favorite TV',
      description: 'Get a users list of favourite TV shows.',
      successDescription: '200',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'language?': type('string'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'session_id?': type('string'),
        'sort_by?': type("'created_at.asc' | 'created_at.desc'"),
      }),
    )
    .output(
      type({
        'page?': 'number.integer',
        'results?': type(
          type({
            'adult?': 'boolean',
            'backdrop_path?': 'string',
            'genre_ids?': 'number.integer[]',
            'id?': 'number.integer',
            'origin_country?': 'string[]',
            'original_language?': 'string',
            'original_name?': 'string',
            'overview?': 'string',
            'popularity?': 'number',
            'poster_path?': 'string',
            'first_air_date?': 'string',
            'name?': 'string',
            'vote_average?': 'number',
            'vote_count?': 'number.integer',
          }),
        ).array(),
        'total_pages?': 'number.integer',
        'total_results?': 'number.integer',
      }),
    ),
  get3AccountAccountIdLists: oc
    .route({
      method: 'GET',
      path: '/3/account/{account_id}/lists',
      summary: 'Lists',
      description: 'Get a users list of custom lists.',
      successDescription: '200',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'session_id?': type('string'),
      }),
    )
    .output(
      type({
        'page?': 'number.integer',
        'results?': type(
          type({
            'description?': 'string',
            'favorite_count?': 'number.integer',
            'id?': 'number.integer',
            'item_count?': 'number.integer',
            'iso_639_1?': 'string',
            'list_type?': 'string',
            'name?': 'string',
            'poster_path?': 'unknown',
          }),
        ).array(),
        'total_pages?': 'number.integer',
        'total_results?': 'number.integer',
      }),
    ),
  get3AccountAccountIdRatedMovies: oc
    .route({
      method: 'GET',
      path: '/3/account/{account_id}/rated/movies',
      summary: 'Rated Movies',
      description: 'Get a users list of rated movies.',
      successDescription: '200',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'language?': type('string'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'session_id?': type('string'),
        'sort_by?': type("'created_at.asc' | 'created_at.desc'"),
      }),
    )
    .output(
      type({
        'page?': 'number.integer',
        'results?': type(
          type({
            'adult?': 'boolean',
            'backdrop_path?': 'string',
            'genre_ids?': 'number.integer[]',
            'id?': 'number.integer',
            'original_language?': 'string',
            'original_title?': 'string',
            'overview?': 'string',
            'popularity?': 'number',
            'poster_path?': 'string',
            'release_date?': 'string',
            'title?': 'string',
            'video?': 'boolean',
            'vote_average?': 'number',
            'vote_count?': 'number.integer',
            'rating?': 'number.integer',
          }),
        ).array(),
        'total_pages?': 'number.integer',
        'total_results?': 'number.integer',
      }),
    ),
  get3AccountAccountIdRatedTv: oc
    .route({
      method: 'GET',
      path: '/3/account/{account_id}/rated/tv',
      summary: 'Rated TV',
      description: 'Get a users list of rated TV shows.',
      successDescription: '200',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'language?': type('string'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'session_id?': type('string'),
        'sort_by?': type("'created_at.asc' | 'created_at.desc'"),
      }),
    )
    .output(
      type({
        'page?': 'number.integer',
        'results?': type(
          type({
            'adult?': 'boolean',
            'backdrop_path?': 'string',
            'genre_ids?': 'number.integer[]',
            'id?': 'number.integer',
            'origin_country?': 'string[]',
            'original_language?': 'string',
            'original_name?': 'string',
            'overview?': 'string',
            'popularity?': 'number',
            'poster_path?': 'string',
            'first_air_date?': 'string',
            'name?': 'string',
            'vote_average?': 'number',
            'vote_count?': 'number.integer',
            'rating?': 'number.integer',
          }),
        ).array(),
        'total_pages?': 'number.integer',
        'total_results?': 'number.integer',
      }),
    ),
  get3AccountAccountIdRatedTvEpisodes: oc
    .route({
      method: 'GET',
      path: '/3/account/{account_id}/rated/tv/episodes',
      summary: 'Rated TV Episodes',
      description: 'Get a users list of rated TV episodes.',
      successDescription: '200',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'language?': type('string'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'session_id?': type('string'),
        'sort_by?': type("'created_at.asc' | 'created_at.desc'"),
      }),
    )
    .output(
      type({
        'page?': 'number.integer',
        'results?': type(
          type({
            'air_date?': 'string',
            'episode_number?': 'number.integer',
            'id?': 'number.integer',
            'name?': 'string',
            'overview?': 'string',
            'production_code?': 'string',
            'runtime?': 'number.integer',
            'season_number?': 'number.integer',
            'show_id?': 'number.integer',
            'still_path?': 'string',
            'vote_average?': 'number',
            'vote_count?': 'number.integer',
            'rating?': 'number.integer',
          }),
        ).array(),
        'total_pages?': 'number.integer',
        'total_results?': 'number.integer',
      }),
    ),
  get3AccountAccountIdWatchlistMovies: oc
    .route({
      method: 'GET',
      path: '/3/account/{account_id}/watchlist/movies',
      summary: 'Watchlist Movies',
      description: 'Get a list of movies added to a users watchlist.',
      successDescription: '200',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'language?': type('string'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'session_id?': type('string'),
        'sort_by?': type("'created_at.asc' | 'created_at.desc'"),
      }),
    )
    .output(
      type({
        'page?': 'number.integer',
        'results?': type(
          type({
            'adult?': 'boolean',
            'backdrop_path?': 'string',
            'genre_ids?': 'number.integer[]',
            'id?': 'number.integer',
            'original_language?': 'string',
            'original_title?': 'string',
            'overview?': 'string',
            'popularity?': 'number',
            'poster_path?': 'string',
            'release_date?': 'string',
            'title?': 'string',
            'video?': 'boolean',
            'vote_average?': 'number',
            'vote_count?': 'number.integer',
          }),
        ).array(),
        'total_pages?': 'number.integer',
        'total_results?': 'number.integer',
      }),
    ),
  get3AccountAccountIdWatchlistTv: oc
    .route({
      method: 'GET',
      path: '/3/account/{account_id}/watchlist/tv',
      summary: 'Watchlist TV',
      description: 'Get a list of TV shows added to a users watchlist.',
      successDescription: '200',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'language?': type('string'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'session_id?': type('string'),
        'sort_by?': type("'created_at.asc' | 'created_at.desc'"),
      }),
    )
    .output(
      type({
        'page?': 'number.integer',
        'results?': type(
          type({
            'adult?': 'boolean',
            'backdrop_path?': 'string',
            'genre_ids?': 'number.integer[]',
            'id?': 'number.integer',
            'origin_country?': 'string[]',
            'original_language?': 'string',
            'original_name?': 'string',
            'overview?': 'string',
            'popularity?': 'number',
            'poster_path?': 'string',
            'first_air_date?': 'string',
            'name?': 'string',
            'vote_average?': 'number',
            'vote_count?': 'number.integer',
          }),
        ).array(),
        'total_pages?': 'number.integer',
        'total_results?': 'number.integer',
      }),
    ),
  get3AuthenticationGuestSessionNew: oc
    .route({
      method: 'GET',
      path: '/3/authentication/guest_session/new',
      summary: 'Create Guest Session',
      successDescription: '200',
    })
    .output(
      type({ 'success?': 'boolean', 'guest_session_id?': 'string', 'expires_at?': 'string' }),
    ),
  get3AuthenticationTokenNew: oc
    .route({
      method: 'GET',
      path: '/3/authentication/token/new',
      summary: 'Create Request Token',
      successDescription: '200',
    })
    .output(type({ 'success?': 'boolean', 'expires_at?': 'string', 'request_token?': 'string' })),
  post3AuthenticationSessionNew: oc
    .route({
      method: 'POST',
      path: '/3/authentication/session/new',
      summary: 'Create Session',
      successDescription: '200',
    })
    .input(type({ RAW_BODY: 'string' }))
    .output(type({ 'success?': 'boolean', 'session_id?': 'string' })),
  post3AuthenticationSessionConvert4: oc
    .route({
      method: 'POST',
      path: '/3/authentication/session/convert/4',
      summary: 'Create Session (from v4 token)',
      successDescription: '200',
    })
    .input(type({ RAW_BODY: 'string' }))
    .output(type({ 'success?': 'boolean', 'session_id?': 'string' })),
  post3AuthenticationTokenValidateWithLogin: oc
    .route({
      method: 'POST',
      path: '/3/authentication/token/validate_with_login',
      summary: 'Create Session (with login)',
      description:
        'This method allows an application to validate a request token by entering a username and password.',
      successDescription: '200',
    })
    .input(type({ RAW_BODY: 'string' }))
    .output(type({ 'success?': 'boolean', 'expires_at?': 'string', 'request_token?': 'string' })),
  delete3AuthenticationSession: oc
    .route({
      method: 'DELETE',
      path: '/3/authentication/session',
      summary: 'Delete Session',
      successDescription: '200',
    })
    .input(type({ RAW_BODY: 'string' }))
    .output(type({ 'success?': 'boolean' })),
  get3CertificationMovieList: oc
    .route({
      method: 'GET',
      path: '/3/certification/movie/list',
      summary: 'Movie Certifications',
      description:
        'Get an up to date list of the officially supported movie certifications on TMDB.',
      successDescription: '200',
    })
    .output(
      type({
        'certifications?': type({
          'AU?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'BG?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'BR?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'CA?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'CA-QC?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'DE?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'DK?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'ES?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'FI?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'FR?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'GB?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'HU?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'IN?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'IT?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'LT?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'MY?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'NL?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'NO?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'NZ?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'PH?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'PT?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'RU?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'SE?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'US?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'KR?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'SK?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'TH?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'MX?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'ID?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'TR?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'AR?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'GR?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'TW?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'ZA?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'SG?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'IE?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'PR?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'JP?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'VI?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'CH?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'IL?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'HK?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'MO?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'LV?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'LU?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
        }),
      }),
    ),
  get3CertificationTvList: oc
    .route({
      method: 'GET',
      path: '/3/certification/tv/list',
      summary: 'TV Certifications',
      successDescription: '200',
    })
    .output(
      type({
        'certifications?': type({
          'AU?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'BR?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'CA?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'CA-QC?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'DE?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'ES?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'FR?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'GB?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'HU?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'KR?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'LT?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'NL?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'PH?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'PT?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'RU?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'SK?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'TH?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'US?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'IT?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'FI?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'MY?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'NZ?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'NO?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'BG?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'MX?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'IN?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'DK?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'SE?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'ID?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'TR?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'AR?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'PL?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'MA?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'GR?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'IL?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'TW?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'ZA?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'SG?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'PR?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'VI?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
        }),
      }),
    ),
  get3MovieChanges: oc
    .route({
      method: 'GET',
      path: '/3/movie/changes',
      summary: 'Movie List',
      description:
        'Get a list of all of the movie ids that have been changed in the past 24 hours.',
      successDescription: '200',
    })
    .input(
      type({
        'end_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'start_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    )
    .output(
      type({
        'results?': type(type({ 'id?': 'number.integer', 'adult?': 'boolean' })).array(),
        'page?': 'number.integer',
        'total_pages?': 'number.integer',
        'total_results?': 'number.integer',
      }),
    ),
  get3PersonChanges: oc
    .route({
      method: 'GET',
      path: '/3/person/changes',
      summary: 'People List',
      successDescription: '200',
    })
    .input(
      type({
        'end_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'start_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    )
    .output(
      type({
        'results?': type(type({ 'id?': 'number.integer', 'adult?': 'boolean' })).array(),
        'page?': 'number.integer',
        'total_pages?': 'number.integer',
        'total_results?': 'number.integer',
      }),
    ),
  get3TvChanges: oc
    .route({ method: 'GET', path: '/3/tv/changes', summary: 'TV List', successDescription: '200' })
    .input(
      type({
        'end_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'start_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    )
    .output(
      type({
        'results?': type(type({ 'id?': 'number.integer', 'adult?': 'boolean' })).array(),
        'page?': 'number.integer',
        'total_pages?': 'number.integer',
        'total_results?': 'number.integer',
      }),
    ),
  get3CollectionCollectionId: oc
    .route({
      method: 'GET',
      path: '/3/collection/{collection_id}',
      summary: 'Details',
      description: 'Get collection details by ID.',
      successDescription: '200',
    })
    .input(
      type({
        collection_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'language?': type('string'),
      }),
    )
    .output(
      type({
        'id?': 'number.integer',
        'name?': 'string',
        'original_language?': 'string',
        'original_name?': 'string',
        'overview?': 'string',
        'poster_path?': 'string',
        'backdrop_path?': 'string',
        'parts?': type(
          type({
            'adult?': 'boolean',
            'backdrop_path?': 'string',
            'id?': 'number.integer',
            'name?': 'string',
            'original_name?': 'string',
            'overview?': 'string',
            'poster_path?': 'string',
            'media_type?': 'string',
            'original_language?': 'string',
            'genre_ids?': 'number.integer[]',
            'popularity?': 'number',
            'release_date?': 'string',
            'video?': 'boolean',
            'vote_average?': 'number',
            'vote_count?': 'number.integer',
          }),
        ).array(),
      }),
    ),
  get3CollectionCollectionIdImages: oc
    .route({
      method: 'GET',
      path: '/3/collection/{collection_id}/images',
      summary: 'Images',
      description: 'Get the images that belong to a collection.',
      successDescription: '200',
    })
    .input(
      type({
        collection_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'include_image_language?': type('string'),
        'language?': type('string'),
      }),
    )
    .output(
      type({
        'id?': 'number.integer',
        'backdrops?': type(
          type({
            'aspect_ratio?': 'number',
            'height?': 'number.integer',
            'iso_639_1?': 'unknown',
            'file_path?': 'string',
            'vote_average?': 'number',
            'vote_count?': 'number.integer',
            'width?': 'number.integer',
          }),
        ).array(),
        'posters?': type(
          type({
            'aspect_ratio?': 'number',
            'height?': 'number.integer',
            'iso_639_1?': 'string',
            'file_path?': 'string',
            'vote_average?': 'number',
            'vote_count?': 'number.integer',
            'width?': 'number.integer',
          }),
        ).array(),
      }),
    ),
  get3CollectionCollectionIdTranslations: oc
    .route({
      method: 'GET',
      path: '/3/collection/{collection_id}/translations',
      summary: 'Translations',
      successDescription: '200',
    })
    .input(
      type({
        collection_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(
      type({
        'id?': 'number.integer',
        'translations?': type(
          type({
            'iso_3166_1?': 'string',
            'iso_639_1?': 'string',
            'name?': 'string',
            'english_name?': 'string',
            'data?': type({ 'title?': 'string', 'overview?': 'string', 'homepage?': 'string' }),
          }),
        ).array(),
      }),
    ),
  get3CompanyCompanyId: oc
    .route({
      method: 'GET',
      path: '/3/company/{company_id}',
      summary: 'Details',
      description: 'Get the company details by ID.',
      successDescription: '200',
    })
    .input(
      type({
        company_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(
      type({
        'description?': 'string',
        'headquarters?': 'string',
        'homepage?': 'string',
        'id?': 'number.integer',
        'logo_path?': 'string',
        'name?': 'string',
        'origin_country?': 'string',
        'parent_company?': 'unknown',
      }),
    ),
  get3CompanyCompanyIdAlternativeNames: oc
    .route({
      method: 'GET',
      path: '/3/company/{company_id}/alternative_names',
      summary: 'Alternative Names',
      description: 'Get the company details by ID.',
      successDescription: '200',
    })
    .input(
      type({
        company_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(
      type({
        'id?': 'number.integer',
        'results?': type(type({ 'name?': 'string', 'type?': 'string' })).array(),
      }),
    ),
  get3CompanyCompanyIdImages: oc
    .route({
      method: 'GET',
      path: '/3/company/{company_id}/images',
      summary: 'Images',
      description: 'Get the company logos by id.',
      successDescription: '200',
    })
    .input(
      type({
        company_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(
      type({
        'id?': 'number.integer',
        'logos?': type(
          type({
            'aspect_ratio?': 'number',
            'file_path?': 'string',
            'height?': 'number.integer',
            'id?': 'string',
            'file_type?': 'string',
            'vote_average?': 'number',
            'vote_count?': 'number.integer',
            'width?': 'number.integer',
          }),
        ).array(),
      }),
    ),
  get3Configuration: oc
    .route({
      method: 'GET',
      path: '/3/configuration',
      summary: 'Details',
      description: 'Query the API configuration details.',
      successDescription: '200',
    })
    .output(
      type({
        'images?': type({
          'base_url?': 'string',
          'secure_base_url?': 'string',
          'backdrop_sizes?': 'string[]',
          'logo_sizes?': 'string[]',
          'poster_sizes?': 'string[]',
          'profile_sizes?': 'string[]',
          'still_sizes?': 'string[]',
        }),
        'change_keys?': 'string[]',
      }),
    ),
  get3ConfigurationCountries: oc
    .route({
      method: 'GET',
      path: '/3/configuration/countries',
      summary: 'Countries',
      description: 'Get the list of countries (ISO 3166-1 tags) used throughout TMDB.',
      successDescription: '200',
    })
    .input(type({ 'language?': type('string') }))
    .output(
      type(
        type({ 'iso_3166_1?': 'string', 'english_name?': 'string', 'native_name?': 'string' }),
      ).array(),
    ),
  get3ConfigurationJobs: oc
    .route({
      method: 'GET',
      path: '/3/configuration/jobs',
      summary: 'Jobs',
      description: 'Get the list of the jobs and departments we use on TMDB.',
      successDescription: '200',
    })
    .output(type(type({ 'department?': 'string', 'jobs?': 'string[]' })).array()),
  get3ConfigurationLanguages: oc
    .route({
      method: 'GET',
      path: '/3/configuration/languages',
      summary: 'Languages',
      description: 'Get the list of languages (ISO 639-1 tags) used throughout TMDB.',
      successDescription: '200',
    })
    .output(
      type(type({ 'iso_639_1?': 'string', 'english_name?': 'string', 'name?': 'string' })).array(),
    ),
  get3ConfigurationPrimaryTranslations: oc
    .route({
      method: 'GET',
      path: '/3/configuration/primary_translations',
      summary: 'Primary Translations',
      description: 'Get a list of the officially supported translations on TMDB.',
      successDescription: '200',
    })
    .output(type('string[]')),
  get3ConfigurationTimezones: oc
    .route({
      method: 'GET',
      path: '/3/configuration/timezones',
      summary: 'Timezones',
      description: 'Get the list of timezones used throughout TMDB.',
      successDescription: '200',
    })
    .output(type(type({ 'iso_3166_1?': 'string', 'zones?': 'string[]' })).array()),
  get3CreditCreditId: oc
    .route({
      method: 'GET',
      path: '/3/credit/{credit_id}',
      summary: 'Details',
      description: 'Get a movie or TV credit details by ID.',
      successDescription: '200',
    })
    .input(type({ credit_id: type('string'), 'language?': type('string') }))
    .output(
      type({
        'credit_type?': 'string',
        'department?': 'string',
        'job?': 'string',
        'media?': type({
          'adult?': 'boolean',
          'backdrop_path?': 'string',
          'id?': 'number.integer',
          'name?': 'string',
          'original_language?': 'string',
          'original_name?': 'string',
          'overview?': 'string',
          'poster_path?': 'string',
          'media_type?': 'string',
          'genre_ids?': 'number.integer[]',
          'popularity?': 'number',
          'first_air_date?': 'string',
          'vote_average?': 'number',
          'vote_count?': 'number.integer',
          'origin_country?': 'string[]',
          'character?': 'string',
          'episodes?': 'unknown[]',
          'seasons?': type(
            type({
              'air_date?': 'string',
              'episode_count?': 'number.integer',
              'id?': 'number.integer',
              'name?': 'string',
              'overview?': 'string',
              'poster_path?': 'string',
              'season_number?': 'number.integer',
              'show_id?': 'number.integer',
            }),
          ).array(),
        }),
        'media_type?': 'string',
        'id?': 'string',
        'person?': type({
          'adult?': 'boolean',
          'id?': 'number.integer',
          'name?': 'string',
          'original_name?': 'string',
          'media_type?': 'string',
          'popularity?': 'number',
          'gender?': 'number.integer',
          'known_for_department?': 'string',
          'profile_path?': 'string',
        }),
      }),
    ),
  get3DiscoverMovie: oc
    .route({
      method: 'GET',
      path: '/3/discover/movie',
      summary: 'Movie',
      description: 'Find movies using over 30 filters and sort options.',
      successDescription: '200',
    })
    .input(
      type({
        'certification?': type('string'),
        'certification.gte?': type('string'),
        'certification.lte?': type('string'),
        'certification_country?': type('string'),
        'include_adult?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_video?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'language?': type('string'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'primary_release_year?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'primary_release_date.gte?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'primary_release_date.lte?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'region?': type('string'),
        'release_date.gte?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'release_date.lte?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'sort_by?': type(
          "'original_title.asc' | 'original_title.desc' | 'popularity.asc' | 'popularity.desc' | 'revenue.asc' | 'revenue.desc' | 'primary_release_date.asc' | 'title.asc' | 'title.desc' | 'primary_release_date.desc' | 'vote_average.asc' | 'vote_average.desc' | 'vote_count.asc' | 'vote_count.desc'",
        ),
        'vote_average.gte?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        'vote_average.lte?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        'vote_count.gte?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        'vote_count.lte?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        'watch_region?': type('string'),
        'with_cast?': type('string'),
        'with_companies?': type('string'),
        'with_crew?': type('string'),
        'with_genres?': type('string'),
        'with_keywords?': type('string'),
        'with_origin_country?': type('string'),
        'with_original_language?': type('string'),
        'with_people?': type('string'),
        'with_release_type?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'with_runtime.gte?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'with_runtime.lte?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'with_watch_monetization_types?': type('string'),
        'with_watch_providers?': type('string'),
        'without_companies?': type('string'),
        'without_genres?': type('string'),
        'without_keywords?': type('string'),
        'without_watch_providers?': type('string'),
        'year?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(
      type({
        'page?': 'number.integer',
        'results?': type(
          type({
            'adult?': 'boolean',
            'backdrop_path?': 'string',
            'genre_ids?': 'number.integer[]',
            'id?': 'number.integer',
            'original_language?': 'string',
            'original_title?': 'string',
            'overview?': 'string',
            'popularity?': 'number',
            'poster_path?': 'string',
            'release_date?': 'string',
            'title?': 'string',
            'video?': 'boolean',
            'vote_average?': 'number',
            'vote_count?': 'number.integer',
          }),
        ).array(),
        'total_pages?': 'number.integer',
        'total_results?': 'number.integer',
      }),
    ),
  get3DiscoverTv: oc
    .route({
      method: 'GET',
      path: '/3/discover/tv',
      summary: 'TV',
      description: 'Find TV shows using over 30 filters and sort options.',
      successDescription: '200',
    })
    .input(
      type({
        'air_date.gte?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'air_date.lte?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'first_air_date_year?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'first_air_date.gte?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'first_air_date.lte?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'include_adult?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_null_first_air_dates?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'language?': type('string'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'screened_theatrically?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'sort_by?': type(
          "'first_air_date.asc' | 'first_air_date.desc' | 'name.asc' | 'name.desc' | 'original_name.asc' | 'original_name.desc' | 'popularity.asc' | 'popularity.desc' | 'vote_average.asc' | 'vote_average.desc' | 'vote_count.asc' | 'vote_count.desc'",
        ),
        'timezone?': type('string'),
        'vote_average.gte?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        'vote_average.lte?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        'vote_count.gte?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        'vote_count.lte?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        'watch_region?': type('string'),
        'with_companies?': type('string'),
        'with_genres?': type('string'),
        'with_keywords?': type('string'),
        'with_networks?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'with_origin_country?': type('string'),
        'with_original_language?': type('string'),
        'with_runtime.gte?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'with_runtime.lte?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'with_status?': type('string'),
        'with_watch_monetization_types?': type('string'),
        'with_watch_providers?': type('string'),
        'without_companies?': type('string'),
        'without_genres?': type('string'),
        'without_keywords?': type('string'),
        'without_watch_providers?': type('string'),
        'with_type?': type('string'),
      }),
    )
    .output(
      type({
        'page?': 'number.integer',
        'results?': type(
          type({
            'backdrop_path?': 'string',
            'first_air_date?': 'string',
            'genre_ids?': 'number.integer[]',
            'id?': 'number.integer',
            'name?': 'string',
            'origin_country?': 'string[]',
            'original_language?': 'string',
            'original_name?': 'string',
            'overview?': 'string',
            'popularity?': 'number',
            'poster_path?': 'string',
            'vote_average?': 'number.integer',
            'vote_count?': 'number.integer',
          }),
        ).array(),
        'total_pages?': 'number.integer',
        'total_results?': 'number.integer',
      }),
    ),
  get3FindExternalId: oc
    .route({
      method: 'GET',
      path: '/3/find/{external_id}',
      summary: 'Find By ID',
      description: "Find data by external ID's.",
      successDescription: '200',
    })
    .input(
      type({
        external_id: type('string'),
        external_source: type(
          "'imdb_id' | 'facebook_id' | 'instagram_id' | 'tvdb_id' | 'tiktok_id' | 'twitter_id' | 'wikidata_id' | 'youtube_id'",
        ),
        'language?': type('string'),
      }),
    )
    .output(
      type({
        'movie_results?': type(
          type({
            'adult?': 'boolean',
            'backdrop_path?': 'string',
            'id?': 'number.integer',
            'title?': 'string',
            'original_language?': 'string',
            'original_title?': 'string',
            'overview?': 'string',
            'poster_path?': 'string',
            'media_type?': 'string',
            'genre_ids?': 'number.integer[]',
            'popularity?': 'number',
            'release_date?': 'string',
            'video?': 'boolean',
            'vote_average?': 'number',
            'vote_count?': 'number.integer',
          }),
        ).array(),
        'person_results?': 'unknown[]',
        'tv_results?': 'unknown[]',
        'tv_episode_results?': 'unknown[]',
        'tv_season_results?': 'unknown[]',
      }),
    ),
  get3GenreMovieList: oc
    .route({
      method: 'GET',
      path: '/3/genre/movie/list',
      summary: 'Movie List',
      description: 'Get the list of official genres for movies.',
      successDescription: '200',
    })
    .input(type({ 'language?': type('string') }))
    .output(
      type({ 'genres?': type(type({ 'id?': 'number.integer', 'name?': 'string' })).array() }),
    ),
  get3GenreTvList: oc
    .route({
      method: 'GET',
      path: '/3/genre/tv/list',
      summary: 'TV List',
      description: 'Get the list of official genres for TV shows.',
      successDescription: '200',
    })
    .input(type({ 'language?': type('string') }))
    .output(
      type({ 'genres?': type(type({ 'id?': 'number.integer', 'name?': 'string' })).array() }),
    ),
  get3GuestSessionGuestSessionIdRatedMovies: oc
    .route({
      method: 'GET',
      path: '/3/guest_session/{guest_session_id}/rated/movies',
      summary: 'Rated Movies',
      description: 'Get the rated movies for a guest session.',
      successDescription: '200',
    })
    .input(
      type({
        guest_session_id: type('string'),
        'language?': type('string'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'sort_by?': type("'created_at.asc' | 'created_at.desc'"),
      }),
    )
    .output(
      type({
        'page?': 'number.integer',
        'results?': type(
          type({
            'adult?': 'boolean',
            'backdrop_path?': 'string',
            'genre_ids?': 'number.integer[]',
            'id?': 'number.integer',
            'original_language?': 'string',
            'original_title?': 'string',
            'overview?': 'string',
            'popularity?': 'number',
            'poster_path?': 'string',
            'release_date?': 'string',
            'title?': 'string',
            'video?': 'boolean',
            'vote_average?': 'number',
            'vote_count?': 'number.integer',
            'rating?': 'number',
          }),
        ).array(),
        'total_pages?': 'number.integer',
        'total_results?': 'number.integer',
      }),
    ),
  get3GuestSessionGuestSessionIdRatedTv: oc
    .route({
      method: 'GET',
      path: '/3/guest_session/{guest_session_id}/rated/tv',
      summary: 'Rated TV',
      description: 'Get the rated TV shows for a guest session.',
      successDescription: '200',
    })
    .input(
      type({
        guest_session_id: type('string'),
        'language?': type('string'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'sort_by?': type("'created_at.asc' | 'created_at.desc'"),
      }),
    )
    .output(
      type({
        'page?': 'number.integer',
        'results?': type(
          type({
            'adult?': 'boolean',
            'backdrop_path?': 'string',
            'genre_ids?': 'number.integer[]',
            'id?': 'number.integer',
            'origin_country?': 'string[]',
            'original_language?': 'string',
            'original_name?': 'string',
            'overview?': 'string',
            'popularity?': 'number',
            'poster_path?': 'string',
            'first_air_date?': 'string',
            'name?': 'string',
            'vote_average?': 'number',
            'vote_count?': 'number.integer',
            'rating?': 'number',
          }),
        ).array(),
        'total_pages?': 'number.integer',
        'total_results?': 'number.integer',
      }),
    ),
  get3GuestSessionGuestSessionIdRatedTvEpisodes: oc
    .route({
      method: 'GET',
      path: '/3/guest_session/{guest_session_id}/rated/tv/episodes',
      summary: 'Rated TV Episodes',
      description: 'Get the rated TV episodes for a guest session.',
      successDescription: '200',
    })
    .input(
      type({
        guest_session_id: type('string'),
        'language?': type('string'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'sort_by?': type("'created_at.asc' | 'created_at.desc'"),
      }),
    )
    .output(
      type({
        'page?': 'number.integer',
        'results?': type(
          type({
            'air_date?': 'string',
            'episode_number?': 'number.integer',
            'id?': 'number.integer',
            'name?': 'string',
            'overview?': 'string',
            'production_code?': 'string',
            'runtime?': 'number.integer',
            'season_number?': 'number.integer',
            'show_id?': 'number.integer',
            'still_path?': 'string',
            'vote_average?': 'number',
            'vote_count?': 'number.integer',
            'rating?': 'number',
          }),
        ).array(),
        'total_pages?': 'number.integer',
        'total_results?': 'number.integer',
      }),
    ),
  get3KeywordKeywordId: oc
    .route({
      method: 'GET',
      path: '/3/keyword/{keyword_id}',
      summary: 'Details',
      successDescription: '200',
    })
    .input(
      type({
        keyword_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(type({ 'id?': 'number.integer', 'name?': 'string' })),
  get3KeywordKeywordIdMovies: oc
    .route({
      method: 'GET',
      path: '/3/keyword/{keyword_id}/movies',
      summary: 'Movies',
      successDescription: '200',
    })
    .input(
      type({
        keyword_id: type('string'),
        'include_adult?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'language?': type('string'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(
      type({
        'id?': 'number.integer',
        'page?': 'number.integer',
        'results?': type(
          type({
            'adult?': 'boolean',
            'backdrop_path?': 'string',
            'genre_ids?': 'number.integer[]',
            'id?': 'number.integer',
            'original_language?': 'string',
            'original_title?': 'string',
            'overview?': 'string',
            'popularity?': 'number',
            'poster_path?': 'string',
            'release_date?': 'string',
            'title?': 'string',
            'video?': 'boolean',
            'vote_average?': 'number',
            'vote_count?': 'number.integer',
          }),
        ).array(),
        'total_pages?': 'number.integer',
        'total_results?': 'number.integer',
      }),
    ),
  post3ListListIdAddItem: oc
    .route({
      method: 'POST',
      path: '/3/list/{list_id}/add_item',
      summary: 'Add Movie',
      description: 'Add a movie to a list.',
      successDescription: '200',
    })
    .input(
      type({
        list_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        session_id: type('string'),
        'RAW_BODY?': type('string'),
      }),
    )
    .output(type({ 'status_code?': 'number.integer', 'status_message?': 'string' })),
  get3ListListIdItemStatus: oc
    .route({
      method: 'GET',
      path: '/3/list/{list_id}/item_status',
      summary: 'Check Item Status',
      description: 'Use this method to check if an item has already been added to the list.',
      successDescription: '200',
    })
    .input(
      type({
        list_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'language?': type('string'),
        'movie_id?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(type({ 'id?': 'number.integer', 'item_present?': 'boolean' })),
  post3ListListIdClear: oc
    .route({
      method: 'POST',
      path: '/3/list/{list_id}/clear',
      summary: 'Clear',
      description: 'Clear all items from a list.',
      successDescription: '200',
    })
    .input(
      type({
        list_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        session_id: type('string'),
        confirm: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(type({ 'status_code?': 'number.integer', 'status_message?': 'string' })),
  post3List: oc
    .route({ method: 'POST', path: '/3/list', summary: 'Create', successDescription: '200' })
    .input(type({ session_id: type('string'), RAW_BODY: type('string') }))
    .output(
      type({
        'status_message?': 'string',
        'success?': 'boolean',
        'status_code?': 'number.integer',
        'list_id?': 'number.integer',
      }),
    ),
  get3ListListId: oc
    .route({
      method: 'GET',
      path: '/3/list/{list_id}',
      summary: 'Details',
      successDescription: '200',
    })
    .input(
      type({
        list_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'language?': type('string'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(
      type({
        'created_by?': 'string',
        'description?': 'string',
        'favorite_count?': 'number.integer',
        'id?': 'string',
        'items?': type(
          type({
            'adult?': 'boolean',
            'backdrop_path?': 'string',
            'genre_ids?': 'number.integer[]',
            'id?': 'number.integer',
            'media_type?': 'string',
            'original_language?': 'string',
            'original_title?': 'string',
            'overview?': 'string',
            'popularity?': 'number',
            'poster_path?': 'string',
            'release_date?': 'string',
            'title?': 'string',
            'video?': 'boolean',
            'vote_average?': 'number.integer',
            'vote_count?': 'number.integer',
          }),
        ).array(),
        'item_count?': 'number.integer',
        'iso_639_1?': 'string',
        'name?': 'string',
        'poster_path?': 'string',
      }),
    ),
  delete3ListListId: oc
    .route({
      method: 'DELETE',
      path: '/3/list/{list_id}',
      summary: 'Delete',
      description: 'Delete a list.',
      successDescription: '200',
    })
    .input(
      type({
        list_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        session_id: type('string'),
      }),
    )
    .output(type({ 'status_code?': 'number.integer', 'status_message?': 'string' })),
  post3ListListIdRemoveItem: oc
    .route({
      method: 'POST',
      path: '/3/list/{list_id}/remove_item',
      summary: 'Remove Movie',
      description: 'Remove a movie from a list.',
      successDescription: '200',
    })
    .input(
      type({
        list_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        session_id: type('string'),
        RAW_BODY: type('string'),
      }),
    )
    .output(type({ 'status_code?': 'number.integer', 'status_message?': 'string' })),
  get3MovieNowPlaying: oc
    .route({
      method: 'GET',
      path: '/3/movie/now_playing',
      summary: 'Now Playing',
      description: 'Get a list of movies that are currently in theatres.',
      successDescription: '200',
    })
    .input(
      type({
        'language?': type('string'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'region?': type('string'),
      }),
    )
    .output(
      type({
        'dates?': type({ 'maximum?': 'string', 'minimum?': 'string' }),
        'page?': 'number.integer',
        'results?': type(
          type({
            'adult?': 'boolean',
            'backdrop_path?': 'string',
            'genre_ids?': 'number.integer[]',
            'id?': 'number.integer',
            'original_language?': 'string',
            'original_title?': 'string',
            'overview?': 'string',
            'popularity?': 'number',
            'poster_path?': 'string',
            'release_date?': 'string',
            'title?': 'string',
            'video?': 'boolean',
            'vote_average?': 'number',
            'vote_count?': 'number.integer',
          }),
        ).array(),
        'total_pages?': 'number.integer',
        'total_results?': 'number.integer',
      }),
    ),
  get3MoviePopular: oc
    .route({
      method: 'GET',
      path: '/3/movie/popular',
      summary: 'Popular',
      description: 'Get a list of movies ordered by popularity.',
      successDescription: '200',
    })
    .input(
      type({
        'language?': type('string'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'region?': type('string'),
      }),
    )
    .output(
      type({
        'page?': 'number.integer',
        'results?': type(
          type({
            'adult?': 'boolean',
            'backdrop_path?': 'string',
            'genre_ids?': 'number.integer[]',
            'id?': 'number.integer',
            'original_language?': 'string',
            'original_title?': 'string',
            'overview?': 'string',
            'popularity?': 'number',
            'poster_path?': 'string',
            'release_date?': 'string',
            'title?': 'string',
            'video?': 'boolean',
            'vote_average?': 'number',
            'vote_count?': 'number.integer',
          }),
        ).array(),
        'total_pages?': 'number.integer',
        'total_results?': 'number.integer',
      }),
    ),
  get3MovieTopRated: oc
    .route({
      method: 'GET',
      path: '/3/movie/top_rated',
      summary: 'Top Rated',
      description: 'Get a list of movies ordered by rating.',
      successDescription: '200',
    })
    .input(
      type({
        'language?': type('string'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'region?': type('string'),
      }),
    )
    .output(
      type({
        'page?': 'number.integer',
        'results?': type(
          type({
            'adult?': 'boolean',
            'backdrop_path?': 'string',
            'genre_ids?': 'number.integer[]',
            'id?': 'number.integer',
            'original_language?': 'string',
            'original_title?': 'string',
            'overview?': 'string',
            'popularity?': 'number',
            'poster_path?': 'string',
            'release_date?': 'string',
            'title?': 'string',
            'video?': 'boolean',
            'vote_average?': 'number',
            'vote_count?': 'number.integer',
          }),
        ).array(),
        'total_pages?': 'number.integer',
        'total_results?': 'number.integer',
      }),
    ),
  get3MovieUpcoming: oc
    .route({
      method: 'GET',
      path: '/3/movie/upcoming',
      summary: 'Upcoming',
      description: 'Get a list of movies that are being released soon.',
      successDescription: '200',
    })
    .input(
      type({
        'language?': type('string'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'region?': type('string'),
      }),
    )
    .output(
      type({
        'dates?': type({ 'maximum?': 'string', 'minimum?': 'string' }),
        'page?': 'number.integer',
        'results?': type(
          type({
            'adult?': 'boolean',
            'backdrop_path?': 'string',
            'genre_ids?': 'number.integer[]',
            'id?': 'number.integer',
            'original_language?': 'string',
            'original_title?': 'string',
            'overview?': 'string',
            'popularity?': 'number',
            'poster_path?': 'string',
            'release_date?': 'string',
            'title?': 'string',
            'video?': 'boolean',
            'vote_average?': 'number.integer',
            'vote_count?': 'number.integer',
          }),
        ).array(),
        'total_pages?': 'number.integer',
        'total_results?': 'number.integer',
      }),
    ),
  get3MovieMovieId: oc
    .route({
      method: 'GET',
      path: '/3/movie/{movie_id}',
      summary: 'Details',
      description: 'Get the top level details of a movie by ID.',
      successDescription: '200',
    })
    .input(
      type({
        movie_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'append_to_response?': type('string'),
        'language?': type('string'),
      }),
    )
    .output(
      type({
        'adult?': 'boolean',
        'backdrop_path?': 'string',
        'belongs_to_collection?': type({
          'id?': 'number.integer',
          'name?': 'string',
          'poster_path?': 'string',
          'backdrop_path?': 'string',
        }),
        'budget?': 'number.integer',
        'genres?': type(type({ 'id?': 'number.integer', 'name?': 'string' })).array(),
        'homepage?': 'string',
        'id?': 'number.integer',
        'imdb_id?': 'string',
        'origin_country?': 'string[]',
        'original_language?': 'string',
        'original_title?': 'string',
        'overview?': 'string',
        'popularity?': 'number',
        'poster_path?': 'string',
        'production_companies?': type(
          type({
            'id?': 'number.integer',
            'logo_path?': 'string',
            'name?': 'string',
            'origin_country?': 'string',
          }),
        ).array(),
        'production_countries?': type(type({ 'iso_3166_1?': 'string', 'name?': 'string' })).array(),
        'release_date?': 'string',
        'revenue?': 'number.integer',
        'runtime?': 'number.integer',
        'spoken_languages?': type(
          type({ 'english_name?': 'string', 'iso_639_1?': 'string', 'name?': 'string' }),
        ).array(),
        'status?': 'string',
        'tagline?': 'string',
        'title?': 'string',
        'video?': 'boolean',
        'vote_average?': 'number',
        'vote_count?': 'number.integer',
      }),
    ),
  get3MovieMovieIdAccountStates: oc
    .route({
      method: 'GET',
      path: '/3/movie/{movie_id}/account_states',
      summary: 'Account States',
      description: 'Get the rating, watchlist and favourite status of an account.',
      successDescription: '200',
    })
    .input(
      type({
        movie_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'session_id?': type('string'),
        'guest_session_id?': type('string'),
      }),
    )
    .output(
      type({
        'id?': 'number.integer',
        'favorite?': 'boolean',
        'rated?': type({ 'value?': 'number.integer' }),
        'watchlist?': 'boolean',
      }),
    ),
  get3MovieMovieIdAlternativeTitles: oc
    .route({
      method: 'GET',
      path: '/3/movie/{movie_id}/alternative_titles',
      summary: 'Alternative Titles',
      description: 'Get the alternative titles for a movie.',
      successDescription: '200',
    })
    .input(
      type({
        movie_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'country?': type('string'),
      }),
    )
    .output(
      type({
        'id?': 'number.integer',
        'titles?': type(
          type({ 'iso_3166_1?': 'string', 'title?': 'string', 'type?': 'string' }),
        ).array(),
      }),
    ),
  get3MovieMovieIdChanges: oc
    .route({
      method: 'GET',
      path: '/3/movie/{movie_id}/changes',
      summary: 'Changes',
      description: 'Get the recent changes for a movie.',
      successDescription: '200',
    })
    .input(
      type({
        movie_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'end_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'start_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    )
    .output(
      type({
        'changes?': type(
          type({
            'key?': 'string',
            'items?': type(
              type({
                'id?': 'string',
                'action?': 'string',
                'time?': 'string',
                'iso_639_1?': 'string',
                'iso_3166_1?': 'string',
                'value?': type({ 'poster?': type({ 'file_path?': 'string' }) }),
              }),
            ).array(),
          }),
        ).array(),
      }),
    ),
  get3MovieMovieIdCredits: oc
    .route({
      method: 'GET',
      path: '/3/movie/{movie_id}/credits',
      summary: 'Credits',
      successDescription: '200',
    })
    .input(
      type({
        movie_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'language?': type('string'),
      }),
    )
    .output(
      type({
        'id?': 'number.integer',
        'cast?': type(
          type({
            'adult?': 'boolean',
            'gender?': 'number.integer',
            'id?': 'number.integer',
            'known_for_department?': 'string',
            'name?': 'string',
            'original_name?': 'string',
            'popularity?': 'number',
            'profile_path?': 'string',
            'cast_id?': 'number.integer',
            'character?': 'string',
            'credit_id?': 'string',
            'order?': 'number.integer',
          }),
        ).array(),
        'crew?': type(
          type({
            'adult?': 'boolean',
            'gender?': 'number.integer',
            'id?': 'number.integer',
            'known_for_department?': 'string',
            'name?': 'string',
            'original_name?': 'string',
            'popularity?': 'number',
            'profile_path?': 'string',
            'credit_id?': 'string',
            'department?': 'string',
            'job?': 'string',
          }),
        ).array(),
      }),
    ),
  get3MovieMovieIdExternalIds: oc
    .route({
      method: 'GET',
      path: '/3/movie/{movie_id}/external_ids',
      summary: 'External IDs',
      successDescription: '200',
    })
    .input(
      type({
        movie_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(
      type({
        'id?': 'number.integer',
        'imdb_id?': 'string',
        'wikidata_id?': 'unknown',
        'facebook_id?': 'string',
        'instagram_id?': 'unknown',
        'twitter_id?': 'unknown',
      }),
    ),
  get3MovieMovieIdImages: oc
    .route({
      method: 'GET',
      path: '/3/movie/{movie_id}/images',
      summary: 'Images',
      description: 'Get the images that belong to a movie.',
      successDescription: '200',
    })
    .input(
      type({
        movie_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'include_image_language?': type('string'),
        'language?': type('string'),
      }),
    )
    .output(
      type({
        'backdrops?': type(
          type({
            'aspect_ratio?': 'number',
            'height?': 'number.integer',
            'iso_639_1?': 'unknown',
            'file_path?': 'string',
            'vote_average?': 'number',
            'vote_count?': 'number.integer',
            'width?': 'number.integer',
          }),
        ).array(),
        'id?': 'number.integer',
        'logos?': type(
          type({
            'aspect_ratio?': 'number',
            'height?': 'number.integer',
            'iso_639_1?': 'string',
            'file_path?': 'string',
            'vote_average?': 'number',
            'vote_count?': 'number.integer',
            'width?': 'number.integer',
          }),
        ).array(),
        'posters?': type(
          type({
            'aspect_ratio?': 'number',
            'height?': 'number.integer',
            'iso_639_1?': 'string',
            'file_path?': 'string',
            'vote_average?': 'number',
            'vote_count?': 'number.integer',
            'width?': 'number.integer',
          }),
        ).array(),
      }),
    ),
  get3MovieMovieIdKeywords: oc
    .route({
      method: 'GET',
      path: '/3/movie/{movie_id}/keywords',
      summary: 'Keywords',
      successDescription: '200',
    })
    .input(type({ movie_id: type('string') }))
    .output(
      type({
        'id?': 'number.integer',
        'keywords?': type(type({ 'id?': 'number.integer', 'name?': 'string' })).array(),
      }),
    ),
  get3MovieLatest: oc
    .route({
      method: 'GET',
      path: '/3/movie/latest',
      summary: 'Latest',
      description: 'Get the newest movie ID.',
      successDescription: '200',
    })
    .output(
      type({
        'adult?': 'boolean',
        'backdrop_path?': 'unknown',
        'belongs_to_collection?': 'unknown',
        'budget?': 'number.integer',
        'genres?': 'unknown[]',
        'homepage?': 'string',
        'id?': 'number.integer',
        'imdb_id?': 'unknown',
        'original_language?': 'string',
        'original_title?': 'string',
        'overview?': 'string',
        'popularity?': 'number.integer',
        'poster_path?': 'unknown',
        'production_companies?': 'unknown[]',
        'production_countries?': 'unknown[]',
        'release_date?': 'string',
        'revenue?': 'number.integer',
        'runtime?': 'number.integer',
        'spoken_languages?': 'unknown[]',
        'status?': 'string',
        'tagline?': 'string',
        'title?': 'string',
        'video?': 'boolean',
        'vote_average?': 'number.integer',
        'vote_count?': 'number.integer',
      }),
    ),
  get3MovieMovieIdLists: oc
    .route({
      method: 'GET',
      path: '/3/movie/{movie_id}/lists',
      summary: 'Lists',
      description: 'Get the lists that a movie has been added to.',
      successDescription: '200',
    })
    .input(
      type({
        movie_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'language?': type('string'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(
      type({
        'id?': 'number.integer',
        'page?': 'number.integer',
        'results?': type(
          type({
            'description?': 'string',
            'favorite_count?': 'number.integer',
            'id?': 'number.integer',
            'item_count?': 'number.integer',
            'iso_639_1?': 'string',
            'list_type?': 'string',
            'name?': 'string',
            'poster_path?': 'unknown',
          }),
        ).array(),
        'total_pages?': 'number.integer',
        'total_results?': 'number.integer',
      }),
    ),
  get3MovieMovieIdRecommendations: oc
    .route({
      method: 'GET',
      path: '/3/movie/{movie_id}/recommendations',
      summary: 'Recommendations',
      successDescription: '200',
    })
    .input(
      type({
        movie_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'language?': type('string'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(type({})),
  get3MovieMovieIdReleaseDates: oc
    .route({
      method: 'GET',
      path: '/3/movie/{movie_id}/release_dates',
      summary: 'Release Dates',
      description: 'Get the release dates and certifications for a movie.',
      successDescription: '200',
    })
    .input(
      type({
        movie_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(
      type({
        'id?': 'number.integer',
        'results?': type(
          type({
            'iso_3166_1?': 'string',
            'release_dates?': type(
              type({
                'certification?': 'string',
                'descriptors?': 'unknown[]',
                'iso_639_1?': 'string',
                'note?': 'string',
                'release_date?': 'string',
                'type?': 'number.integer',
              }),
            ).array(),
          }),
        ).array(),
      }),
    ),
  get3MovieMovieIdReviews: oc
    .route({
      method: 'GET',
      path: '/3/movie/{movie_id}/reviews',
      summary: 'Reviews',
      description: 'Get the user reviews for a movie.',
      successDescription: '200',
    })
    .input(
      type({
        movie_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'language?': type('string'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(
      type({
        'id?': 'number.integer',
        'page?': 'number.integer',
        'results?': type(
          type({
            'author?': 'string',
            'author_details?': type({
              'name?': 'string',
              'username?': 'string',
              'avatar_path?': 'string',
              'rating?': 'unknown',
            }),
            'content?': 'string',
            'created_at?': 'string',
            'id?': 'string',
            'updated_at?': 'string',
            'url?': 'string',
          }),
        ).array(),
        'total_pages?': 'number.integer',
        'total_results?': 'number.integer',
      }),
    ),
  get3MovieMovieIdSimilar: oc
    .route({
      method: 'GET',
      path: '/3/movie/{movie_id}/similar',
      summary: 'Similar',
      description: 'Get the similar movies based on genres and keywords.',
      successDescription: '200',
    })
    .input(
      type({
        movie_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'language?': type('string'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(
      type({
        'page?': 'number.integer',
        'results?': type(
          type({
            'adult?': 'boolean',
            'backdrop_path?': 'string',
            'genre_ids?': 'number.integer[]',
            'id?': 'number.integer',
            'original_language?': 'string',
            'original_title?': 'string',
            'overview?': 'string',
            'popularity?': 'number',
            'poster_path?': 'string',
            'release_date?': 'string',
            'title?': 'string',
            'video?': 'boolean',
            'vote_average?': 'number',
            'vote_count?': 'number.integer',
          }),
        ).array(),
        'total_pages?': 'number.integer',
        'total_results?': 'number.integer',
      }),
    ),
  get3MovieMovieIdTranslations: oc
    .route({
      method: 'GET',
      path: '/3/movie/{movie_id}/translations',
      summary: 'Translations',
      description: 'Get the translations for a movie.',
      successDescription: '200',
    })
    .input(
      type({
        movie_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(
      type({
        'id?': 'number.integer',
        'translations?': type(
          type({
            'iso_3166_1?': 'string',
            'iso_639_1?': 'string',
            'name?': 'string',
            'english_name?': 'string',
            'data?': type({
              'homepage?': 'string',
              'overview?': 'string',
              'runtime?': 'number.integer',
              'tagline?': 'string',
              'title?': 'string',
            }),
          }),
        ).array(),
      }),
    ),
  get3MovieMovieIdVideos: oc
    .route({
      method: 'GET',
      path: '/3/movie/{movie_id}/videos',
      summary: 'Videos',
      successDescription: '200',
    })
    .input(
      type({
        movie_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'language?': type('string'),
      }),
    )
    .output(
      type({
        'id?': 'number.integer',
        'results?': type(
          type({
            'iso_639_1?': 'string',
            'iso_3166_1?': 'string',
            'name?': 'string',
            'key?': 'string',
            'site?': 'string',
            'size?': 'number.integer',
            'type?': 'string',
            'official?': 'boolean',
            'published_at?': 'string',
            'id?': 'string',
          }),
        ).array(),
      }),
    ),
  get3MovieMovieIdWatchProviders: oc
    .route({
      method: 'GET',
      path: '/3/movie/{movie_id}/watch/providers',
      summary: 'Watch Providers',
      description: 'Get the list of streaming providers we have for a movie.',
      successDescription: '200',
    })
    .input(
      type({
        movie_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(
      type({
        'id?': 'number.integer',
        'results?': type({
          'AE?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'rent?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'AL?': type({
            'link?': 'string',
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'AR?': type({
            'link?': 'string',
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'rent?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'AT?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'rent?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'AU?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'BA?': type({
            'link?': 'string',
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'BB?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'BE?': type({
            'link?': 'string',
            'rent?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'BG?': type({
            'link?': 'string',
            'rent?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'BH?': type({
            'link?': 'string',
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'BO?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'BR?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'BS?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'CA?': type({
            'link?': 'string',
            'rent?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'CH?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'rent?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'CL?': type({
            'link?': 'string',
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'rent?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'CO?': type({
            'link?': 'string',
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'rent?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'CR?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'CV?': type({
            'link?': 'string',
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'rent?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'CZ?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'rent?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'DE?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'rent?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'DK?': type({
            'link?': 'string',
            'rent?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'DO?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'EC?': type({
            'link?': 'string',
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'rent?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'EE?': type({
            'link?': 'string',
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'rent?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'EG?': type({
            'link?': 'string',
            'rent?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'ES?': type({
            'link?': 'string',
            'rent?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'ads?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'FI?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'rent?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'FJ?': type({
            'link?': 'string',
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'FR?': type({
            'link?': 'string',
            'rent?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'GB?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'rent?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'GF?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'GI?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'GR?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'rent?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'GT?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'HK?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'HN?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'HR?': type({
            'link?': 'string',
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'ads?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'HU?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'rent?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'ID?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'IE?': type({
            'link?': 'string',
            'rent?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'IL?': type({
            'link?': 'string',
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'IN?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'rent?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'IQ?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'IS?': type({
            'link?': 'string',
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'IT?': type({
            'link?': 'string',
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'rent?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'JM?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'JO?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'JP?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'rent?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'KR?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'KW?': type({
            'link?': 'string',
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'LB?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'LI?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'LT?': type({
            'link?': 'string',
            'rent?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'LV?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'MD?': type({
            'link?': 'string',
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'MK?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'MT?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'rent?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'MU?': type({
            'link?': 'string',
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'rent?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'MX?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'MY?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'MZ?': type({
            'link?': 'string',
            'rent?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'NL?': type({
            'link?': 'string',
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'rent?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'NO?': type({
            'link?': 'string',
            'rent?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'NZ?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'OM?': type({
            'link?': 'string',
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'rent?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'PA?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'PE?': type({
            'link?': 'string',
            'rent?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'PH?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'PK?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'PL?': type({
            'link?': 'string',
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'rent?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'PS?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'PT?': type({
            'link?': 'string',
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'rent?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'PY?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'QA?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'RO?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'RS?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'RU?': type({
            'link?': 'string',
            'rent?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'SA?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'rent?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'SE?': type({
            'link?': 'string',
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'rent?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'SG?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'SI?': type({
            'link?': 'string',
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'SK?': type({
            'link?': 'string',
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'rent?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'SM?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'SV?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'TH?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'TR?': type({
            'link?': 'string',
            'rent?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'TT?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'TW?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'UG?': type({
            'link?': 'string',
            'rent?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'US?': type({
            'link?': 'string',
            'rent?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'UY?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'VE?': type({
            'link?': 'string',
            'rent?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'YE?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'ZA?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'rent?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
        }),
      }),
    ),
  post3MovieMovieIdRating: oc
    .route({
      method: 'POST',
      path: '/3/movie/{movie_id}/rating',
      summary: 'Add Rating',
      description: 'Rate a movie and save it to your rated list.',
      successDescription: '200',
    })
    .input(
      type({
        movie_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'guest_session_id?': type('string'),
        'session_id?': type('string'),
        RAW_BODY: type('string'),
      }),
    )
    .output(type({ 'status_code?': 'number.integer', 'status_message?': 'string' })),
  delete3MovieMovieIdRating: oc
    .route({
      method: 'DELETE',
      path: '/3/movie/{movie_id}/rating',
      summary: 'Delete Rating',
      description: 'Delete a user rating.',
      successDescription: '200',
    })
    .input(
      type({
        movie_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'guest_session_id?': type('string'),
        'session_id?': type('string'),
      }),
    )
    .output(type({ 'status_code?': 'number.integer', 'status_message?': 'string' })),
  get3NetworkNetworkId: oc
    .route({
      method: 'GET',
      path: '/3/network/{network_id}',
      summary: 'Details',
      successDescription: '200',
    })
    .input(
      type({
        network_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(
      type({
        'headquarters?': 'string',
        'homepage?': 'string',
        'id?': 'number.integer',
        'logo_path?': 'string',
        'name?': 'string',
        'origin_country?': 'string',
      }),
    ),
  get3NetworkNetworkIdAlternativeNames: oc
    .route({
      method: 'GET',
      path: '/3/network/{network_id}/alternative_names',
      summary: 'Alternative Names',
      description: 'Get the alternative names of a network.',
      successDescription: '200',
    })
    .input(
      type({
        network_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(
      type({
        'id?': 'number.integer',
        'results?': type(type({ 'name?': 'string', 'type?': 'string' })).array(),
      }),
    ),
  get3NetworkNetworkIdImages: oc
    .route({
      method: 'GET',
      path: '/3/network/{network_id}/images',
      summary: 'Images',
      description: 'Get the TV network logos by id.',
      successDescription: '200',
    })
    .input(
      type({
        network_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(
      type({
        'id?': 'number.integer',
        'logos?': type(
          type({
            'aspect_ratio?': 'number',
            'file_path?': 'string',
            'height?': 'number.integer',
            'id?': 'string',
            'file_type?': 'string',
            'vote_average?': 'number',
            'vote_count?': 'number.integer',
            'width?': 'number.integer',
          }),
        ).array(),
      }),
    ),
  get3PersonPopular: oc
    .route({
      method: 'GET',
      path: '/3/person/popular',
      summary: 'Popular',
      description: 'Get a list of people ordered by popularity.',
      successDescription: '200',
    })
    .input(
      type({
        'language?': type('string'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(
      type({
        'page?': 'number.integer',
        'results?': type(
          type({
            'adult?': 'boolean',
            'gender?': 'number.integer',
            'id?': 'number.integer',
            'known_for?': type(
              type({
                'adult?': 'boolean',
                'backdrop_path?': 'string',
                'genre_ids?': 'number.integer[]',
                'id?': 'number.integer',
                'media_type?': 'string',
                'original_language?': 'string',
                'original_title?': 'string',
                'overview?': 'string',
                'poster_path?': 'string',
                'release_date?': 'string',
                'title?': 'string',
                'video?': 'boolean',
                'vote_average?': 'number',
                'vote_count?': 'number.integer',
              }),
            ).array(),
            'known_for_department?': 'string',
            'name?': 'string',
            'popularity?': 'number',
            'profile_path?': 'string',
          }),
        ).array(),
        'total_pages?': 'number.integer',
        'total_results?': 'number.integer',
      }),
    ),
  get3PersonPersonId: oc
    .route({
      method: 'GET',
      path: '/3/person/{person_id}',
      summary: 'Details',
      description: 'Query the top level details of a person.',
      successDescription: '200',
    })
    .input(
      type({
        person_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'append_to_response?': type('string'),
        'language?': type('string'),
      }),
    )
    .output(
      type({
        'adult?': 'boolean',
        'also_known_as?': 'string[]',
        'biography?': 'string',
        'birthday?': 'string',
        'deathday?': 'unknown',
        'gender?': 'number.integer',
        'homepage?': 'unknown',
        'id?': 'number.integer',
        'imdb_id?': 'string',
        'known_for_department?': 'string',
        'name?': 'string',
        'place_of_birth?': 'string',
        'popularity?': 'number',
        'profile_path?': 'string',
      }),
    ),
  get3PersonPersonIdChanges: oc
    .route({
      method: 'GET',
      path: '/3/person/{person_id}/changes',
      summary: 'Changes',
      description: 'Get the recent changes for a person.',
      successDescription: '200',
    })
    .input(
      type({
        person_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'end_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'start_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    )
    .output(
      type({
        'changes?': type(
          type({
            'key?': 'string',
            'items?': type(
              type({
                'id?': 'string',
                'action?': 'string',
                'time?': 'string',
                'iso_639_1?': 'string',
                'iso_3166_1?': 'string',
                'value?': 'string',
              }),
            ).array(),
          }),
        ).array(),
      }),
    ),
  get3PersonPersonIdCombinedCredits: oc
    .route({
      method: 'GET',
      path: '/3/person/{person_id}/combined_credits',
      summary: 'Combined Credits',
      description: 'Get the combined movie and TV credits that belong to a person.',
      successDescription: '200',
    })
    .input(type({ person_id: type('string'), 'language?': type('string') }))
    .output(
      type({
        'cast?': type(
          type({
            'adult?': 'boolean',
            'backdrop_path?': 'string',
            'genre_ids?': 'number.integer[]',
            'id?': 'number.integer',
            'original_language?': 'string',
            'original_title?': 'string',
            'overview?': 'string',
            'popularity?': 'number',
            'poster_path?': 'string',
            'release_date?': 'string',
            'title?': 'string',
            'video?': 'boolean',
            'vote_average?': 'number',
            'vote_count?': 'number.integer',
            'character?': 'string',
            'credit_id?': 'string',
            'order?': 'number.integer',
            'media_type?': 'string',
          }),
        ).array(),
        'crew?': type(
          type({
            'adult?': 'boolean',
            'backdrop_path?': 'string',
            'genre_ids?': 'number.integer[]',
            'id?': 'number.integer',
            'original_language?': 'string',
            'original_title?': 'string',
            'overview?': 'string',
            'popularity?': 'number',
            'poster_path?': 'string',
            'release_date?': 'string',
            'title?': 'string',
            'video?': 'boolean',
            'vote_average?': 'number',
            'vote_count?': 'number.integer',
            'credit_id?': 'string',
            'department?': 'string',
            'job?': 'string',
            'media_type?': 'string',
          }),
        ).array(),
        'id?': 'number.integer',
      }),
    ),
  get3PersonPersonIdExternalIds: oc
    .route({
      method: 'GET',
      path: '/3/person/{person_id}/external_ids',
      summary: 'External IDs',
      description: "Get the external ID's that belong to a person.",
      successDescription: '200',
    })
    .input(
      type({
        person_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(
      type({
        'id?': 'number.integer',
        'freebase_mid?': 'string',
        'freebase_id?': 'string',
        'imdb_id?': 'string',
        'tvrage_id?': 'number.integer',
        'wikidata_id?': 'string',
        'facebook_id?': 'string',
        'instagram_id?': 'string',
        'tiktok_id?': 'string',
        'twitter_id?': 'string',
        'youtube_id?': 'unknown',
      }),
    ),
  get3PersonPersonIdImages: oc
    .route({
      method: 'GET',
      path: '/3/person/{person_id}/images',
      summary: 'Images',
      description: 'Get the profile images that belong to a person.',
      successDescription: '200',
    })
    .input(
      type({
        person_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(
      type({
        'id?': 'number.integer',
        'profiles?': type(
          type({
            'aspect_ratio?': 'number',
            'height?': 'number.integer',
            'iso_639_1?': 'unknown',
            'file_path?': 'string',
            'vote_average?': 'number',
            'vote_count?': 'number.integer',
            'width?': 'number.integer',
          }),
        ).array(),
      }),
    ),
  get3PersonLatest: oc
    .route({
      method: 'GET',
      path: '/3/person/latest',
      summary: 'Latest',
      description:
        'Get the newest created person. This is a live response and will continuously change.',
      successDescription: '200',
    })
    .output(
      type({
        'adult?': 'boolean',
        'also_known_as?': 'unknown[]',
        'biography?': 'string',
        'birthday?': 'unknown',
        'deathday?': 'unknown',
        'gender?': 'number.integer',
        'homepage?': 'unknown',
        'id?': 'number.integer',
        'imdb_id?': 'unknown',
        'known_for_department?': 'unknown',
        'name?': 'string',
        'place_of_birth?': 'unknown',
        'popularity?': 'number.integer',
        'profile_path?': 'unknown',
      }),
    ),
  get3PersonPersonIdMovieCredits: oc
    .route({
      method: 'GET',
      path: '/3/person/{person_id}/movie_credits',
      summary: 'Movie Credits',
      description: 'Get the movie credits for a person.',
      successDescription: '200',
    })
    .input(
      type({
        person_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'language?': type('string'),
      }),
    )
    .output(
      type({
        'cast?': type(
          type({
            'adult?': 'boolean',
            'backdrop_path?': 'string',
            'genre_ids?': 'number.integer[]',
            'id?': 'number.integer',
            'original_language?': 'string',
            'original_title?': 'string',
            'overview?': 'string',
            'popularity?': 'number',
            'poster_path?': 'string',
            'release_date?': 'string',
            'title?': 'string',
            'video?': 'boolean',
            'vote_average?': 'number',
            'vote_count?': 'number.integer',
            'character?': 'string',
            'credit_id?': 'string',
            'order?': 'number.integer',
          }),
        ).array(),
        'crew?': type(
          type({
            'adult?': 'boolean',
            'backdrop_path?': 'string',
            'genre_ids?': 'number.integer[]',
            'id?': 'number.integer',
            'original_language?': 'string',
            'original_title?': 'string',
            'overview?': 'string',
            'popularity?': 'number',
            'poster_path?': 'string',
            'release_date?': 'string',
            'title?': 'string',
            'video?': 'boolean',
            'vote_average?': 'number',
            'vote_count?': 'number.integer',
            'credit_id?': 'string',
            'department?': 'string',
            'job?': 'string',
          }),
        ).array(),
        'id?': 'number.integer',
      }),
    ),
  get3PersonPersonIdTvCredits: oc
    .route({
      method: 'GET',
      path: '/3/person/{person_id}/tv_credits',
      summary: 'TV Credits',
      description: 'Get the TV credits that belong to a person.',
      successDescription: '200',
    })
    .input(
      type({
        person_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'language?': type('string'),
      }),
    )
    .output(
      type({
        'cast?': type(
          type({
            'adult?': 'boolean',
            'backdrop_path?': 'string',
            'genre_ids?': 'number.integer[]',
            'id?': 'number.integer',
            'origin_country?': 'string[]',
            'original_language?': 'string',
            'original_name?': 'string',
            'overview?': 'string',
            'popularity?': 'number',
            'poster_path?': 'string',
            'first_air_date?': 'string',
            'name?': 'string',
            'vote_average?': 'number',
            'vote_count?': 'number.integer',
            'character?': 'string',
            'credit_id?': 'string',
            'episode_count?': 'number.integer',
          }),
        ).array(),
        'crew?': type(
          type({
            'adult?': 'boolean',
            'backdrop_path?': 'string',
            'genre_ids?': 'number.integer[]',
            'id?': 'number.integer',
            'origin_country?': 'string[]',
            'original_language?': 'string',
            'original_name?': 'string',
            'overview?': 'string',
            'popularity?': 'number',
            'poster_path?': 'string',
            'first_air_date?': 'string',
            'name?': 'string',
            'vote_average?': 'number',
            'vote_count?': 'number.integer',
            'credit_id?': 'string',
            'department?': 'string',
            'episode_count?': 'number.integer',
            'job?': 'string',
          }),
        ).array(),
        'id?': 'number.integer',
      }),
    ),
  get3PersonPersonIdTaggedImages: oc
    .route({
      method: 'GET',
      path: '/3/person/{person_id}/tagged_images',
      summary: 'Tagged Images',
      description: 'Get the tagged images for a person.',
      successDescription: '200',
    })
    .input(
      type({
        person_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(
      type({
        'id?': 'number.integer',
        'page?': 'number.integer',
        'results?': type(
          type({
            'aspect_ratio?': 'number',
            'file_path?': 'string',
            'height?': 'number.integer',
            'id?': 'string',
            'iso_639_1?': 'string',
            'vote_average?': 'number',
            'vote_count?': 'number.integer',
            'width?': 'number.integer',
            'image_type?': 'string',
            'media?': type({
              'adult?': 'boolean',
              'backdrop_path?': 'string',
              'id?': 'number.integer',
              'title?': 'string',
              'original_language?': 'string',
              'original_title?': 'string',
              'overview?': 'string',
              'poster_path?': 'string',
              'media_type?': 'string',
              'genre_ids?': 'number.integer[]',
              'popularity?': 'number',
              'release_date?': 'string',
              'video?': 'boolean',
              'vote_average?': 'number',
              'vote_count?': 'number.integer',
            }),
            'media_type?': 'string',
          }),
        ).array(),
        'total_pages?': 'number.integer',
        'total_results?': 'number.integer',
      }),
    ),
  get3PersonPersonIdTranslations: oc
    .route({
      method: 'GET',
      path: '/3/person/{person_id}/translations',
      summary: 'Translations',
      description: 'Get the translations that belong to a person.',
      successDescription: '200',
    })
    .input(
      type({
        person_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(
      type({
        'id?': 'number.integer',
        'translations?': type(
          type({
            'iso_3166_1?': 'string',
            'iso_639_1?': 'string',
            'name?': 'string',
            'english_name?': 'string',
            'data?': type({ 'biography?': 'string', 'name?': 'string' }),
          }),
        ).array(),
      }),
    ),
  get3ReviewReviewId: oc
    .route({
      method: 'GET',
      path: '/3/review/{review_id}',
      summary: 'Details',
      description: 'Retrieve the details of a movie or TV show review.',
      successDescription: '200',
    })
    .input(type({ review_id: type('string') }))
    .output(
      type({
        'id?': 'string',
        'author?': 'string',
        'author_details?': type({
          'name?': 'string',
          'username?': 'string',
          'avatar_path?': 'string',
          'rating?': 'number.integer',
        }),
        'content?': 'string',
        'created_at?': 'string',
        'iso_639_1?': 'string',
        'media_id?': 'number.integer',
        'media_title?': 'string',
        'media_type?': 'string',
        'updated_at?': 'string',
        'url?': 'string',
      }),
    ),
  get3SearchCollection: oc
    .route({
      method: 'GET',
      path: '/3/search/collection',
      summary: 'Collection',
      description: 'Search for collections by their original, translated and alternative names.',
      successDescription: '200',
    })
    .input(
      type({
        query: type('string'),
        'include_adult?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'language?': type('string'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'region?': type('string'),
      }),
    )
    .output(
      type({
        'page?': 'number.integer',
        'results?': type(
          type({
            'adult?': 'boolean',
            'backdrop_path?': 'string',
            'id?': 'number.integer',
            'name?': 'string',
            'original_language?': 'string',
            'original_name?': 'string',
            'overview?': 'string',
            'poster_path?': 'string',
          }),
        ).array(),
        'total_pages?': 'number.integer',
        'total_results?': 'number.integer',
      }),
    ),
  get3SearchCompany: oc
    .route({
      method: 'GET',
      path: '/3/search/company',
      summary: 'Company',
      description: 'Search for companies by their original and alternative names.',
      successDescription: '200',
    })
    .input(
      type({
        query: type('string'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(
      type({
        'page?': 'number.integer',
        'results?': type(
          type({
            'id?': 'number.integer',
            'logo_path?': 'string',
            'name?': 'string',
            'origin_country?': 'string',
          }),
        ).array(),
        'total_pages?': 'number.integer',
        'total_results?': 'number.integer',
      }),
    ),
  get3SearchKeyword: oc
    .route({
      method: 'GET',
      path: '/3/search/keyword',
      summary: 'Keyword',
      description: 'Search for keywords by their name.',
      successDescription: '200',
    })
    .input(
      type({
        query: type('string'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(
      type({
        'page?': 'number.integer',
        'results?': type(type({ 'id?': 'number.integer', 'name?': 'string' })).array(),
        'total_pages?': 'number.integer',
        'total_results?': 'number.integer',
      }),
    ),
  get3SearchMovie: oc
    .route({
      method: 'GET',
      path: '/3/search/movie',
      summary: 'Movie',
      description: 'Search for movies by their original, translated and alternative titles.',
      successDescription: '200',
    })
    .input(
      type({
        query: type('string'),
        'include_adult?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'language?': type('string'),
        'primary_release_year?': type('string'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'region?': type('string'),
        'year?': type('string'),
      }),
    )
    .output(
      type({
        'page?': 'number.integer',
        'results?': type(
          type({
            'adult?': 'boolean',
            'backdrop_path?': 'string',
            'genre_ids?': 'number.integer[]',
            'id?': 'number.integer',
            'original_language?': 'string',
            'original_title?': 'string',
            'overview?': 'string',
            'popularity?': 'number',
            'poster_path?': 'string',
            'release_date?': 'string',
            'title?': 'string',
            'video?': 'boolean',
            'vote_average?': 'number',
            'vote_count?': 'number.integer',
          }),
        ).array(),
        'total_pages?': 'number.integer',
        'total_results?': 'number.integer',
      }),
    ),
  get3SearchMulti: oc
    .route({
      method: 'GET',
      path: '/3/search/multi',
      summary: 'Multi',
      description:
        'Use multi search when you want to search for movies, TV shows and people in a single request.',
      successDescription: '200',
    })
    .input(
      type({
        query: type('string'),
        'include_adult?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'language?': type('string'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(
      type({
        'page?': 'number.integer',
        'results?': type(
          type({
            'adult?': 'boolean',
            'backdrop_path?': 'string',
            'id?': 'number.integer',
            'title?': 'string',
            'original_language?': 'string',
            'original_title?': 'string',
            'overview?': 'string',
            'poster_path?': 'string',
            'media_type?': 'string',
            'genre_ids?': 'number.integer[]',
            'popularity?': 'number',
            'release_date?': 'string',
            'video?': 'boolean',
            'vote_average?': 'number',
            'vote_count?': 'number.integer',
            'name?': 'string',
            'original_name?': 'string',
          }),
        ).array(),
        'total_pages?': 'number.integer',
        'total_results?': 'number.integer',
      }),
    ),
  get3SearchPerson: oc
    .route({
      method: 'GET',
      path: '/3/search/person',
      summary: 'Person',
      description: 'Search for people by their name and also known as names.',
      successDescription: '200',
    })
    .input(
      type({
        query: type('string'),
        'include_adult?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'language?': type('string'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(
      type({
        'page?': 'number.integer',
        'results?': type(
          type({
            'adult?': 'boolean',
            'gender?': 'number.integer',
            'id?': 'number.integer',
            'known_for_department?': 'string',
            'name?': 'string',
            'original_name?': 'string',
            'popularity?': 'number',
            'profile_path?': 'string',
            'known_for?': type(
              type({
                'adult?': 'boolean',
                'backdrop_path?': 'string',
                'id?': 'number.integer',
                'title?': 'string',
                'original_language?': 'string',
                'original_title?': 'string',
                'overview?': 'string',
                'poster_path?': 'string',
                'media_type?': 'string',
                'genre_ids?': 'number.integer[]',
                'popularity?': 'number',
                'release_date?': 'string',
                'video?': 'boolean',
                'vote_average?': 'number',
                'vote_count?': 'number.integer',
              }),
            ).array(),
          }),
        ).array(),
        'total_pages?': 'number.integer',
        'total_results?': 'number.integer',
      }),
    ),
  get3SearchTv: oc
    .route({
      method: 'GET',
      path: '/3/search/tv',
      summary: 'TV',
      description: 'Search for TV shows by their original, translated and also known as names.',
      successDescription: '200',
    })
    .input(
      type({
        query: type('string'),
        'first_air_date_year?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'include_adult?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'language?': type('string'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'year?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(
      type({
        'page?': 'number.integer',
        'results?': type(
          type({
            'adult?': 'boolean',
            'backdrop_path?': 'string',
            'genre_ids?': 'number.integer[]',
            'id?': 'number.integer',
            'origin_country?': 'string[]',
            'original_language?': 'string',
            'original_name?': 'string',
            'overview?': 'string',
            'popularity?': 'number',
            'poster_path?': 'string',
            'first_air_date?': 'string',
            'name?': 'string',
            'vote_average?': 'number',
            'vote_count?': 'number.integer',
          }),
        ).array(),
        'total_pages?': 'number.integer',
        'total_results?': 'number.integer',
      }),
    ),
  get3TrendingAllTimeWindow: oc
    .route({
      method: 'GET',
      path: '/3/trending/all/{time_window}',
      summary: 'All',
      description: 'Get the trending movies, TV shows and people.',
      successDescription: '200',
    })
    .input(type({ time_window: type("'day' | 'week'"), 'language?': type('string') }))
    .output(
      type({
        'page?': 'number.integer',
        'results?': type(
          type({
            'adult?': 'boolean',
            'backdrop_path?': 'string',
            'id?': 'number.integer',
            'title?': 'string',
            'original_language?': 'string',
            'original_title?': 'string',
            'overview?': 'string',
            'poster_path?': 'string',
            'media_type?': 'string',
            'genre_ids?': 'number.integer[]',
            'popularity?': 'number',
            'release_date?': 'string',
            'video?': 'boolean',
            'vote_average?': 'number',
            'vote_count?': 'number.integer',
          }),
        ).array(),
        'total_pages?': 'number.integer',
        'total_results?': 'number.integer',
      }),
    ),
  get3TrendingMovieTimeWindow: oc
    .route({
      method: 'GET',
      path: '/3/trending/movie/{time_window}',
      summary: 'Movies',
      description: 'Get the trending movies on TMDB.',
      successDescription: '200',
    })
    .input(type({ time_window: type("'day' | 'week'"), 'language?': type('string') }))
    .output(
      type({
        'page?': 'number.integer',
        'results?': type(
          type({
            'adult?': 'boolean',
            'backdrop_path?': 'string',
            'id?': 'number.integer',
            'title?': 'string',
            'original_language?': 'string',
            'original_title?': 'string',
            'overview?': 'string',
            'poster_path?': 'string',
            'media_type?': 'string',
            'genre_ids?': 'number.integer[]',
            'popularity?': 'number',
            'release_date?': 'string',
            'video?': 'boolean',
            'vote_average?': 'number',
            'vote_count?': 'number.integer',
          }),
        ).array(),
        'total_pages?': 'number.integer',
        'total_results?': 'number.integer',
      }),
    ),
  get3TrendingPersonTimeWindow: oc
    .route({
      method: 'GET',
      path: '/3/trending/person/{time_window}',
      summary: 'People',
      description: 'Get the trending people on TMDB.',
      successDescription: '200',
    })
    .input(type({ time_window: type("'day' | 'week'"), 'language?': type('string') }))
    .output(
      type({
        'page?': 'number.integer',
        'results?': type(
          type({
            'adult?': 'boolean',
            'id?': 'number.integer',
            'name?': 'string',
            'original_name?': 'string',
            'media_type?': 'string',
            'popularity?': 'number',
            'gender?': 'number.integer',
            'known_for_department?': 'string',
            'profile_path?': 'string',
            'known_for?': type(
              type({
                'adult?': 'boolean',
                'backdrop_path?': 'string',
                'id?': 'number.integer',
                'title?': 'string',
                'original_language?': 'string',
                'original_title?': 'string',
                'overview?': 'string',
                'poster_path?': 'string',
                'media_type?': 'string',
                'genre_ids?': 'number.integer[]',
                'popularity?': 'number',
                'release_date?': 'string',
                'video?': 'boolean',
                'vote_average?': 'number',
                'vote_count?': 'number.integer',
              }),
            ).array(),
          }),
        ).array(),
        'total_pages?': 'number.integer',
        'total_results?': 'number.integer',
      }),
    ),
  get3TrendingTvTimeWindow: oc
    .route({
      method: 'GET',
      path: '/3/trending/tv/{time_window}',
      summary: 'TV',
      description: 'Get the trending TV shows on TMDB.',
      successDescription: '200',
    })
    .input(type({ time_window: type("'day' | 'week'"), 'language?': type('string') }))
    .output(
      type({
        'page?': 'number.integer',
        'results?': type(
          type({
            'adult?': 'boolean',
            'backdrop_path?': 'string',
            'id?': 'number.integer',
            'name?': 'string',
            'original_language?': 'string',
            'original_name?': 'string',
            'overview?': 'string',
            'poster_path?': 'string',
            'media_type?': 'string',
            'genre_ids?': 'number.integer[]',
            'popularity?': 'number',
            'first_air_date?': 'string',
            'vote_average?': 'number',
            'vote_count?': 'number.integer',
            'origin_country?': 'string[]',
          }),
        ).array(),
        'total_pages?': 'number.integer',
        'total_results?': 'number.integer',
      }),
    ),
  get3TvAiringToday: oc
    .route({
      method: 'GET',
      path: '/3/tv/airing_today',
      summary: 'Airing Today',
      description: 'Get a list of TV shows airing today.',
      successDescription: '200',
    })
    .input(
      type({
        'language?': type('string'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'timezone?': type('string'),
      }),
    )
    .output(
      type({
        'page?': 'number.integer',
        'results?': type(
          type({
            'backdrop_path?': 'string',
            'first_air_date?': 'string',
            'genre_ids?': 'number.integer[]',
            'id?': 'number.integer',
            'name?': 'string',
            'origin_country?': 'string[]',
            'original_language?': 'string',
            'original_name?': 'string',
            'overview?': 'string',
            'popularity?': 'number',
            'poster_path?': 'string',
            'vote_average?': 'number.integer',
            'vote_count?': 'number.integer',
          }),
        ).array(),
        'total_pages?': 'number.integer',
        'total_results?': 'number.integer',
      }),
    ),
  get3TvOnTheAir: oc
    .route({
      method: 'GET',
      path: '/3/tv/on_the_air',
      summary: 'On The Air',
      description: 'Get a list of TV shows that air in the next 7 days.',
      successDescription: '200',
    })
    .input(
      type({
        'language?': type('string'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'timezone?': type('string'),
      }),
    )
    .output(
      type({
        'page?': 'number.integer',
        'results?': type(
          type({
            'backdrop_path?': 'string',
            'first_air_date?': 'string',
            'genre_ids?': 'number.integer[]',
            'id?': 'number.integer',
            'name?': 'string',
            'origin_country?': 'string[]',
            'original_language?': 'string',
            'original_name?': 'string',
            'overview?': 'string',
            'popularity?': 'number',
            'poster_path?': 'string',
            'vote_average?': 'number.integer',
            'vote_count?': 'number.integer',
          }),
        ).array(),
        'total_pages?': 'number.integer',
        'total_results?': 'number.integer',
      }),
    ),
  get3TvPopular: oc
    .route({
      method: 'GET',
      path: '/3/tv/popular',
      summary: 'Popular',
      description: 'Get a list of TV shows ordered by popularity.',
      successDescription: '200',
    })
    .input(
      type({
        'language?': type('string'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(
      type({
        'page?': 'number.integer',
        'results?': type(
          type({
            'backdrop_path?': 'string',
            'first_air_date?': 'string',
            'genre_ids?': 'number.integer[]',
            'id?': 'number.integer',
            'name?': 'string',
            'origin_country?': 'string[]',
            'original_language?': 'string',
            'original_name?': 'string',
            'overview?': 'string',
            'popularity?': 'number',
            'poster_path?': 'string',
            'vote_average?': 'number.integer',
            'vote_count?': 'number.integer',
          }),
        ).array(),
        'total_pages?': 'number.integer',
        'total_results?': 'number.integer',
      }),
    ),
  get3TvTopRated: oc
    .route({
      method: 'GET',
      path: '/3/tv/top_rated',
      summary: 'Top Rated',
      description: 'Get a list of TV shows ordered by rating.',
      successDescription: '200',
    })
    .input(
      type({
        'language?': type('string'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(
      type({
        'page?': 'number.integer',
        'results?': type(
          type({
            'backdrop_path?': 'string',
            'first_air_date?': 'string',
            'genre_ids?': 'number.integer[]',
            'id?': 'number.integer',
            'name?': 'string',
            'origin_country?': 'string[]',
            'original_language?': 'string',
            'original_name?': 'string',
            'overview?': 'string',
            'popularity?': 'number',
            'poster_path?': 'string',
            'vote_average?': 'number',
            'vote_count?': 'number.integer',
          }),
        ).array(),
        'total_pages?': 'number.integer',
        'total_results?': 'number.integer',
      }),
    ),
  get3TvSeriesId: oc
    .route({
      method: 'GET',
      path: '/3/tv/{series_id}',
      summary: 'Details',
      description: 'Get the details of a TV show.',
      successDescription: '200',
    })
    .input(
      type({
        series_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'append_to_response?': type('string'),
        'language?': type('string'),
      }),
    )
    .output(
      type({
        'adult?': 'boolean',
        'backdrop_path?': 'string',
        'created_by?': type(
          type({
            'id?': 'number.integer',
            'credit_id?': 'string',
            'name?': 'string',
            'gender?': 'number.integer',
            'profile_path?': 'string',
          }),
        ).array(),
        'episode_run_time?': 'number.integer[]',
        'first_air_date?': 'string',
        'genres?': type(type({ 'id?': 'number.integer', 'name?': 'string' })).array(),
        'homepage?': 'string',
        'id?': 'number.integer',
        'in_production?': 'boolean',
        'languages?': 'string[]',
        'last_air_date?': 'string',
        'last_episode_to_air?': type({
          'id?': 'number.integer',
          'name?': 'string',
          'overview?': 'string',
          'vote_average?': 'number',
          'vote_count?': 'number.integer',
          'air_date?': 'string',
          'episode_number?': 'number.integer',
          'production_code?': 'string',
          'runtime?': 'number.integer',
          'season_number?': 'number.integer',
          'show_id?': 'number.integer',
          'still_path?': 'string',
        }),
        'name?': 'string',
        'next_episode_to_air?': 'unknown',
        'networks?': type(
          type({
            'id?': 'number.integer',
            'logo_path?': 'string',
            'name?': 'string',
            'origin_country?': 'string',
          }),
        ).array(),
        'number_of_episodes?': 'number.integer',
        'number_of_seasons?': 'number.integer',
        'origin_country?': 'string[]',
        'original_language?': 'string',
        'original_name?': 'string',
        'overview?': 'string',
        'popularity?': 'number',
        'poster_path?': 'string',
        'production_companies?': type(
          type({
            'id?': 'number.integer',
            'logo_path?': 'string',
            'name?': 'string',
            'origin_country?': 'string',
          }),
        ).array(),
        'production_countries?': type(type({ 'iso_3166_1?': 'string', 'name?': 'string' })).array(),
        'seasons?': type(
          type({
            'air_date?': 'string',
            'episode_count?': 'number.integer',
            'id?': 'number.integer',
            'name?': 'string',
            'overview?': 'string',
            'poster_path?': 'string',
            'season_number?': 'number.integer',
            'vote_average?': 'number.integer',
          }),
        ).array(),
        'spoken_languages?': type(
          type({ 'english_name?': 'string', 'iso_639_1?': 'string', 'name?': 'string' }),
        ).array(),
        'status?': 'string',
        'tagline?': 'string',
        'type?': 'string',
        'vote_average?': 'number',
        'vote_count?': 'number.integer',
      }),
    ),
  get3TvSeriesIdAccountStates: oc
    .route({
      method: 'GET',
      path: '/3/tv/{series_id}/account_states',
      summary: 'Account States',
      description: 'Get the rating, watchlist and favourite status.',
      successDescription: '200',
    })
    .input(
      type({
        series_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'session_id?': type('string'),
        'guest_session_id?': type('string'),
      }),
    )
    .output(
      type({
        'id?': 'number.integer',
        'favorite?': 'boolean',
        'rated?': type({ 'value?': 'number.integer' }),
        'watchlist?': 'boolean',
      }),
    ),
  get3TvSeriesIdAggregateCredits: oc
    .route({
      method: 'GET',
      path: '/3/tv/{series_id}/aggregate_credits',
      summary: 'Aggregate Credits',
      description: 'Get the aggregate credits (cast and crew) that have been added to a TV show.',
      successDescription: '200',
    })
    .input(
      type({
        series_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'language?': type('string'),
      }),
    )
    .output(
      type({
        'cast?': type(
          type({
            'adult?': 'boolean',
            'gender?': 'number.integer',
            'id?': 'number.integer',
            'known_for_department?': 'string',
            'name?': 'string',
            'original_name?': 'string',
            'popularity?': 'number',
            'profile_path?': 'string',
            'roles?': type(
              type({
                'credit_id?': 'string',
                'character?': 'string',
                'episode_count?': 'number.integer',
              }),
            ).array(),
            'total_episode_count?': 'number.integer',
            'order?': 'number.integer',
          }),
        ).array(),
        'crew?': type(
          type({
            'adult?': 'boolean',
            'gender?': 'number.integer',
            'id?': 'number.integer',
            'known_for_department?': 'string',
            'name?': 'string',
            'original_name?': 'string',
            'popularity?': 'number',
            'profile_path?': 'string',
            'jobs?': type(
              type({
                'credit_id?': 'string',
                'job?': 'string',
                'episode_count?': 'number.integer',
              }),
            ).array(),
            'department?': 'string',
            'total_episode_count?': 'number.integer',
          }),
        ).array(),
        'id?': 'number.integer',
      }),
    ),
  get3TvSeriesIdAlternativeTitles: oc
    .route({
      method: 'GET',
      path: '/3/tv/{series_id}/alternative_titles',
      summary: 'Alternative Titles',
      description: 'Get the alternative titles that have been added to a TV show.',
      successDescription: '200',
    })
    .input(
      type({
        series_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(
      type({
        'id?': 'number.integer',
        'results?': type(
          type({ 'iso_3166_1?': 'string', 'title?': 'string', 'type?': 'string' }),
        ).array(),
      }),
    ),
  get3TvSeriesIdChanges: oc
    .route({
      method: 'GET',
      path: '/3/tv/{series_id}/changes',
      summary: 'Changes',
      description: 'Get the recent changes for a TV show.',
      successDescription: '200',
    })
    .input(
      type({
        series_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'end_date?': type('string'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'start_date?': type('string'),
      }),
    )
    .output(
      type({
        'changes?': type(
          type({
            'key?': 'string',
            'items?': type(
              type({
                'id?': 'string',
                'action?': 'string',
                'time?': 'string',
                'iso_639_1?': 'string',
                'iso_3166_1?': 'string',
                'value?': type({
                  'poster?': type({ 'file_path?': 'string', 'iso_639_1?': 'string' }),
                }),
                'original_value?': type({
                  'poster?': type({ 'file_path?': 'string', 'iso_639_1?': 'string' }),
                }),
              }),
            ).array(),
          }),
        ).array(),
      }),
    ),
  get3TvSeriesIdContentRatings: oc
    .route({
      method: 'GET',
      path: '/3/tv/{series_id}/content_ratings',
      summary: 'Content Ratings',
      description: 'Get the content ratings that have been added to a TV show.',
      successDescription: '200',
    })
    .input(
      type({
        series_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(
      type({
        'results?': type(
          type({ 'descriptors?': 'unknown[]', 'iso_3166_1?': 'string', 'rating?': 'string' }),
        ).array(),
        'id?': 'number.integer',
      }),
    ),
  get3TvSeriesIdCredits: oc
    .route({
      method: 'GET',
      path: '/3/tv/{series_id}/credits',
      summary: 'Credits',
      description: 'Get the latest season credits of a TV show.',
      successDescription: '200',
    })
    .input(
      type({
        series_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'language?': type('string'),
      }),
    )
    .output(
      type({
        'cast?': type(
          type({
            'adult?': 'boolean',
            'gender?': 'number.integer',
            'id?': 'number.integer',
            'known_for_department?': 'string',
            'name?': 'string',
            'original_name?': 'string',
            'popularity?': 'number',
            'profile_path?': 'string',
            'character?': 'string',
            'credit_id?': 'string',
            'order?': 'number.integer',
          }),
        ).array(),
        'crew?': type(
          type({
            'adult?': 'boolean',
            'gender?': 'number.integer',
            'id?': 'number.integer',
            'known_for_department?': 'string',
            'name?': 'string',
            'original_name?': 'string',
            'popularity?': 'number',
            'profile_path?': 'string',
            'credit_id?': 'string',
            'department?': 'string',
            'job?': 'string',
          }),
        ).array(),
        'id?': 'number.integer',
      }),
    ),
  get3TvSeriesIdEpisodeGroups: oc
    .route({
      method: 'GET',
      path: '/3/tv/{series_id}/episode_groups',
      summary: 'Episode Groups',
      description: 'Get the episode groups that have been added to a TV show.',
      successDescription: '200',
    })
    .input(
      type({
        series_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(
      type({
        'results?': type(
          type({
            'description?': 'string',
            'episode_count?': 'number.integer',
            'group_count?': 'number.integer',
            'id?': 'string',
            'name?': 'string',
            'network?': type({
              'id?': 'number.integer',
              'logo_path?': 'string',
              'name?': 'string',
              'origin_country?': 'string',
            }),
            'type?': 'number.integer',
          }),
        ).array(),
        'id?': 'number.integer',
      }),
    ),
  get3TvSeriesIdExternalIds: oc
    .route({
      method: 'GET',
      path: '/3/tv/{series_id}/external_ids',
      summary: 'External IDs',
      description: 'Get a list of external IDs that have been added to a TV show.',
      successDescription: '200',
    })
    .input(
      type({
        series_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(
      type({
        'id?': 'number.integer',
        'imdb_id?': 'string',
        'freebase_mid?': 'string',
        'freebase_id?': 'string',
        'tvdb_id?': 'number.integer',
        'tvrage_id?': 'number.integer',
        'wikidata_id?': 'string',
        'facebook_id?': 'string',
        'instagram_id?': 'string',
        'twitter_id?': 'string',
      }),
    ),
  get3TvSeriesIdImages: oc
    .route({
      method: 'GET',
      path: '/3/tv/{series_id}/images',
      summary: 'Images',
      description: 'Get the images that belong to a TV series.',
      successDescription: '200',
    })
    .input(
      type({
        series_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'include_image_language?': type('string'),
        'language?': type('string'),
      }),
    )
    .output(
      type({
        'backdrops?': type(
          type({
            'aspect_ratio?': 'number',
            'height?': 'number.integer',
            'iso_639_1?': 'unknown',
            'file_path?': 'string',
            'vote_average?': 'number',
            'vote_count?': 'number.integer',
            'width?': 'number.integer',
          }),
        ).array(),
        'id?': 'number.integer',
        'logos?': type(
          type({
            'aspect_ratio?': 'number',
            'height?': 'number.integer',
            'iso_639_1?': 'string',
            'file_path?': 'string',
            'vote_average?': 'number',
            'vote_count?': 'number.integer',
            'width?': 'number.integer',
          }),
        ).array(),
        'posters?': type(
          type({
            'aspect_ratio?': 'number',
            'height?': 'number.integer',
            'iso_639_1?': 'string',
            'file_path?': 'string',
            'vote_average?': 'number',
            'vote_count?': 'number.integer',
            'width?': 'number.integer',
          }),
        ).array(),
      }),
    ),
  get3TvSeriesIdKeywords: oc
    .route({
      method: 'GET',
      path: '/3/tv/{series_id}/keywords',
      summary: 'Keywords',
      description: 'Get a list of keywords that have been added to a TV show.',
      successDescription: '200',
    })
    .input(
      type({
        series_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(
      type({
        'id?': 'number.integer',
        'results?': type(type({ 'name?': 'string', 'id?': 'number.integer' })).array(),
      }),
    ),
  get3TvLatest: oc
    .route({
      method: 'GET',
      path: '/3/tv/latest',
      summary: 'Latest',
      description: 'Get the newest TV show ID.',
      successDescription: '200',
    })
    .output(
      type({
        'adult?': 'boolean',
        'backdrop_path?': 'unknown',
        'created_by?': 'unknown[]',
        'episode_run_time?': 'unknown[]',
        'first_air_date?': 'string',
        'genres?': 'unknown[]',
        'homepage?': 'string',
        'id?': 'number.integer',
        'in_production?': 'boolean',
        'languages?': 'unknown[]',
        'last_air_date?': 'string',
        'last_episode_to_air?': type({
          'id?': 'number.integer',
          'name?': 'string',
          'overview?': 'string',
          'vote_average?': 'number.integer',
          'vote_count?': 'number.integer',
          'air_date?': 'string',
          'episode_number?': 'number.integer',
          'production_code?': 'string',
          'runtime?': 'unknown',
          'season_number?': 'number.integer',
          'show_id?': 'number.integer',
          'still_path?': 'unknown',
        }),
        'name?': 'string',
        'next_episode_to_air?': 'unknown',
        'networks?': 'unknown[]',
        'number_of_episodes?': 'number.integer',
        'number_of_seasons?': 'number.integer',
        'origin_country?': 'string[]',
        'original_language?': 'string',
        'original_name?': 'string',
        'overview?': 'string',
        'popularity?': 'number.integer',
        'poster_path?': 'unknown',
        'production_companies?': 'unknown[]',
        'production_countries?': 'unknown[]',
        'seasons?': type(
          type({
            'air_date?': 'unknown',
            'episode_count?': 'number.integer',
            'id?': 'number.integer',
            'name?': 'string',
            'overview?': 'string',
            'poster_path?': 'unknown',
            'season_number?': 'number.integer',
          }),
        ).array(),
        'spoken_languages?': 'unknown[]',
        'status?': 'string',
        'tagline?': 'string',
        'type?': 'string',
        'vote_average?': 'number.integer',
        'vote_count?': 'number.integer',
      }),
    ),
  get3TvSeriesIdLists: oc
    .route({
      method: 'GET',
      path: '/3/tv/{series_id}/lists',
      summary: 'Lists',
      description: 'Get the lists that a TV series has been added to.',
      successDescription: '200',
    })
    .input(
      type({
        series_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'language?': type('string'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(
      type({
        'id?': 'number.integer',
        'page?': 'number.integer',
        'results?': type(
          type({
            'description?': 'string',
            'favorite_count?': 'number.integer',
            'id?': 'number.integer',
            'item_count?': 'number.integer',
            'iso_639_1?': 'string',
            'iso_3166_1?': 'string',
            'name?': 'string',
            'poster_path?': 'unknown',
          }),
        ).array(),
        'total_pages?': 'number.integer',
        'total_results?': 'number.integer',
      }),
    ),
  get3TvSeriesIdRecommendations: oc
    .route({
      method: 'GET',
      path: '/3/tv/{series_id}/recommendations',
      summary: 'Recommendations',
      successDescription: '200',
    })
    .input(
      type({
        series_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'language?': type('string'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(
      type({
        'page?': 'number.integer',
        'results?': type(
          type({
            'adult?': 'boolean',
            'backdrop_path?': 'string',
            'id?': 'number.integer',
            'name?': 'string',
            'original_language?': 'string',
            'original_name?': 'string',
            'overview?': 'string',
            'poster_path?': 'string',
            'media_type?': 'string',
            'genre_ids?': 'number.integer[]',
            'popularity?': 'number',
            'first_air_date?': 'string',
            'vote_average?': 'number',
            'vote_count?': 'number.integer',
            'origin_country?': 'string[]',
          }),
        ).array(),
        'total_pages?': 'number.integer',
        'total_results?': 'number.integer',
      }),
    ),
  get3TvSeriesIdReviews: oc
    .route({
      method: 'GET',
      path: '/3/tv/{series_id}/reviews',
      summary: 'Reviews',
      description: 'Get the reviews that have been added to a TV show.',
      successDescription: '200',
    })
    .input(
      type({
        series_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'language?': type('string'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(
      type({
        'id?': 'number.integer',
        'page?': 'number.integer',
        'results?': type(
          type({
            'author?': 'string',
            'author_details?': type({
              'name?': 'string',
              'username?': 'string',
              'avatar_path?': 'string',
              'rating?': 'number.integer',
            }),
            'content?': 'string',
            'created_at?': 'string',
            'id?': 'string',
            'updated_at?': 'string',
            'url?': 'string',
          }),
        ).array(),
        'total_pages?': 'number.integer',
        'total_results?': 'number.integer',
      }),
    ),
  get3TvSeriesIdScreenedTheatrically: oc
    .route({
      method: 'GET',
      path: '/3/tv/{series_id}/screened_theatrically',
      summary: 'Screened Theatrically',
      description: 'Get the seasons and episodes that have screened theatrically.',
      successDescription: '200',
    })
    .input(
      type({
        series_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(
      type({
        'id?': 'number.integer',
        'results?': type(
          type({
            'id?': 'number.integer',
            'episode_number?': 'number.integer',
            'season_number?': 'number.integer',
          }),
        ).array(),
      }),
    ),
  get3TvSeriesIdSimilar: oc
    .route({
      method: 'GET',
      path: '/3/tv/{series_id}/similar',
      summary: 'Similar',
      description: 'Get the similar TV shows.',
      successDescription: '200',
    })
    .input(
      type({
        series_id: type('string'),
        'language?': type('string'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(
      type({
        'page?': 'number.integer',
        'results?': type(
          type({
            'adult?': 'boolean',
            'backdrop_path?': 'string',
            'genre_ids?': 'number.integer[]',
            'id?': 'number.integer',
            'origin_country?': 'string[]',
            'original_language?': 'string',
            'original_name?': 'string',
            'overview?': 'string',
            'popularity?': 'number',
            'poster_path?': 'string',
            'first_air_date?': 'string',
            'name?': 'string',
            'vote_average?': 'number.integer',
            'vote_count?': 'number.integer',
          }),
        ).array(),
        'total_pages?': 'number.integer',
        'total_results?': 'number.integer',
      }),
    ),
  get3TvSeriesIdTranslations: oc
    .route({
      method: 'GET',
      path: '/3/tv/{series_id}/translations',
      summary: 'Translations',
      description: 'Get the translations that have been added to a TV show.',
      successDescription: '200',
    })
    .input(
      type({
        series_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(
      type({
        'id?': 'number.integer',
        'translations?': type(
          type({
            'iso_3166_1?': 'string',
            'iso_639_1?': 'string',
            'name?': 'string',
            'english_name?': 'string',
            'data?': type({
              'name?': 'string',
              'overview?': 'string',
              'homepage?': 'string',
              'tagline?': 'string',
            }),
          }),
        ).array(),
      }),
    ),
  get3TvSeriesIdVideos: oc
    .route({
      method: 'GET',
      path: '/3/tv/{series_id}/videos',
      summary: 'Videos',
      description: 'Get the videos that belong to a TV show.',
      successDescription: '200',
    })
    .input(
      type({
        series_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'include_video_language?': type('string'),
        'language?': type('string'),
      }),
    )
    .output(
      type({
        'id?': 'number.integer',
        'results?': type(
          type({
            'iso_639_1?': 'string',
            'iso_3166_1?': 'string',
            'name?': 'string',
            'key?': 'string',
            'site?': 'string',
            'size?': 'number.integer',
            'type?': 'string',
            'official?': 'boolean',
            'published_at?': 'string',
            'id?': 'string',
          }),
        ).array(),
      }),
    ),
  get3TvSeriesIdWatchProviders: oc
    .route({
      method: 'GET',
      path: '/3/tv/{series_id}/watch/providers',
      summary: 'Watch Providers',
      description: 'Get the list of streaming providers we have for a TV show.',
      successDescription: '200',
    })
    .input(
      type({
        series_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(
      type({
        'id?': 'number.integer',
        'results?': type({
          'AE?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'AR?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'AT?': type({
            'link?': 'string',
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'AU?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'BA?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'BB?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'BE?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'BG?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'BO?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'BR?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'BS?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'CA?': type({
            'link?': 'string',
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'CH?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'CI?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'CL?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'CO?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'CR?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'CZ?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'DE?': type({
            'link?': 'string',
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'DK?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'DO?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'DZ?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'EC?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'EG?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'ES?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'FI?': type({
            'link?': 'string',
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'FR?': type({
            'link?': 'string',
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'GB?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'GF?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'GH?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'GQ?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'GT?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'HK?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'HN?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'HR?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'HU?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'ID?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'IE?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'IL?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'IQ?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'IT?': type({
            'link?': 'string',
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'JM?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'JP?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'rent?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'KE?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'KR?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'LB?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'LT?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'LY?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'MD?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'MK?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'MU?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'MX?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'MY?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'MZ?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'NE?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'NG?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'NL?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'NO?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'NZ?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'PA?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'PE?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'PH?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'PL?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'rent?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'PS?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'PT?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'PY?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'RO?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'RS?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'RU?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'ads?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'SA?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'SC?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'SE?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'SG?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'SI?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'SK?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'SN?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'SV?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'TH?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'TR?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'TT?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'TW?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'TZ?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'UG?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'US?': type({
            'link?': 'string',
            'free?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'UY?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'VE?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'ZA?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'ZM?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
        }),
      }),
    ),
  post3TvSeriesIdRating: oc
    .route({
      method: 'POST',
      path: '/3/tv/{series_id}/rating',
      summary: 'Add Rating',
      description: 'Rate a TV show and save it to your rated list.',
      successDescription: '200',
    })
    .input(
      type({
        series_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'guest_session_id?': type('string'),
        'session_id?': type('string'),
        RAW_BODY: type('string'),
      }),
    )
    .output(type({ 'status_code?': 'number.integer', 'status_message?': 'string' })),
  delete3TvSeriesIdRating: oc
    .route({
      method: 'DELETE',
      path: '/3/tv/{series_id}/rating',
      summary: 'Delete Rating',
      successDescription: '200',
    })
    .input(
      type({
        series_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'guest_session_id?': type('string'),
        'session_id?': type('string'),
      }),
    )
    .output(type({ 'status_code?': 'number.integer', 'status_message?': 'string' })),
  get3TvSeriesIdSeasonSeasonNumber: oc
    .route({
      method: 'GET',
      path: '/3/tv/{series_id}/season/{season_number}',
      summary: 'Details',
      description: 'Query the details of a TV season.',
      successDescription: '200',
    })
    .input(
      type({
        series_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        season_number: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'append_to_response?': type('string'),
        'language?': type('string'),
      }),
    )
    .output(
      type({
        '_id?': 'string',
        'air_date?': 'string',
        'episodes?': type(
          type({
            'air_date?': 'string',
            'episode_number?': 'number.integer',
            'episode_type?': 'string',
            'id?': 'number.integer',
            'name?': 'string',
            'overview?': 'string',
            'production_code?': 'string',
            'runtime?': 'number.integer',
            'season_number?': 'number.integer',
            'show_id?': 'number.integer',
            'still_path?': 'string',
            'vote_average?': 'number',
            'vote_count?': 'number.integer',
            'crew?': type(
              type({
                'department?': 'string',
                'job?': 'string',
                'credit_id?': 'string',
                'adult?': 'boolean',
                'gender?': 'number.integer',
                'id?': 'number.integer',
                'known_for_department?': 'string',
                'name?': 'string',
                'original_name?': 'string',
                'popularity?': 'number',
                'profile_path?': 'string',
              }),
            ).array(),
            'guest_stars?': type(
              type({
                'character?': 'string',
                'credit_id?': 'string',
                'order?': 'number.integer',
                'adult?': 'boolean',
                'gender?': 'number.integer',
                'id?': 'number.integer',
                'known_for_department?': 'string',
                'name?': 'string',
                'original_name?': 'string',
                'popularity?': 'number',
                'profile_path?': 'string',
              }),
            ).array(),
          }),
        ).array(),
        'name?': 'string',
        'networks?': type(
          type({
            'id?': 'number.integer',
            'logo_path?': 'string',
            'name?': 'string',
            'origin_country?': 'string',
          }),
        ).array(),
        'overview?': 'string',
        'id?': 'number.integer',
        'poster_path?': 'string',
        'season_number?': 'number.integer',
        'vote_average?': 'number',
      }),
    ),
  get3TvSeriesIdSeasonSeasonNumberAccountStates: oc
    .route({
      method: 'GET',
      path: '/3/tv/{series_id}/season/{season_number}/account_states',
      summary: 'Account States',
      description: 'Get the rating, watchlist and favourite status.',
      successDescription: '200',
    })
    .input(
      type({
        series_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        season_number: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'session_id?': type('string'),
        'guest_session_id?': type('string'),
      }),
    )
    .output(
      type({
        'id?': 'number.integer',
        'results?': type(
          type({
            'id?': 'number.integer',
            'episode_number?': 'number.integer',
            'rated?': type({ 'value?': 'number.integer' }),
          }),
        ).array(),
      }),
    ),
  get3TvSeriesIdSeasonSeasonNumberAggregateCredits: oc
    .route({
      method: 'GET',
      path: '/3/tv/{series_id}/season/{season_number}/aggregate_credits',
      summary: 'Aggregate Credits',
      description: 'Get the aggregate credits (cast and crew) that have been added to a TV season.',
      successDescription: '200',
    })
    .input(
      type({
        series_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        season_number: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'language?': type('string'),
      }),
    )
    .output(
      type({
        'cast?': type(
          type({
            'adult?': 'boolean',
            'gender?': 'number.integer',
            'id?': 'number.integer',
            'known_for_department?': 'string',
            'name?': 'string',
            'original_name?': 'string',
            'popularity?': 'number',
            'profile_path?': 'string',
            'roles?': type(
              type({
                'credit_id?': 'string',
                'character?': 'string',
                'episode_count?': 'number.integer',
              }),
            ).array(),
            'total_episode_count?': 'number.integer',
            'order?': 'number.integer',
          }),
        ).array(),
        'crew?': type(
          type({
            'adult?': 'boolean',
            'gender?': 'number.integer',
            'id?': 'number.integer',
            'known_for_department?': 'string',
            'name?': 'string',
            'original_name?': 'string',
            'popularity?': 'number',
            'profile_path?': 'unknown',
            'jobs?': type(
              type({
                'credit_id?': 'string',
                'job?': 'string',
                'episode_count?': 'number.integer',
              }),
            ).array(),
            'department?': 'string',
            'total_episode_count?': 'number.integer',
          }),
        ).array(),
        'id?': 'number.integer',
      }),
    ),
  get3TvSeasonSeasonIdChanges: oc
    .route({
      method: 'GET',
      path: '/3/tv/season/{season_id}/changes',
      summary: 'Changes',
      description: 'Get the recent changes for a TV season.',
      successDescription: '200',
    })
    .input(
      type({
        season_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'end_date?': type('string'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'start_date?': type('string'),
      }),
    )
    .output(
      type({
        'changes?': type(
          type({
            'key?': 'string',
            'items?': type(
              type({
                'id?': 'string',
                'action?': 'string',
                'time?': 'string',
                'value?': type({
                  'episode_id?': 'number.integer',
                  'episode_number?': 'number.integer',
                }),
              }),
            ).array(),
          }),
        ).array(),
      }),
    ),
  get3TvSeriesIdSeasonSeasonNumberCredits: oc
    .route({
      method: 'GET',
      path: '/3/tv/{series_id}/season/{season_number}/credits',
      summary: 'Credits',
      successDescription: '200',
    })
    .input(
      type({
        series_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        season_number: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'language?': type('string'),
      }),
    )
    .output(
      type({
        'cast?': type(
          type({
            'adult?': 'boolean',
            'gender?': 'number.integer',
            'id?': 'number.integer',
            'known_for_department?': 'string',
            'name?': 'string',
            'original_name?': 'string',
            'popularity?': 'number',
            'profile_path?': 'string',
            'character?': 'string',
            'credit_id?': 'string',
            'order?': 'number.integer',
          }),
        ).array(),
        'crew?': type(
          type({
            'adult?': 'boolean',
            'gender?': 'number.integer',
            'id?': 'number.integer',
            'known_for_department?': 'string',
            'name?': 'string',
            'original_name?': 'string',
            'popularity?': 'number',
            'profile_path?': 'unknown',
            'credit_id?': 'string',
            'department?': 'string',
            'job?': 'string',
          }),
        ).array(),
        'id?': 'number.integer',
      }),
    ),
  get3TvSeriesIdSeasonSeasonNumberExternalIds: oc
    .route({
      method: 'GET',
      path: '/3/tv/{series_id}/season/{season_number}/external_ids',
      summary: 'External IDs',
      description: 'Get a list of external IDs that have been added to a TV season.',
      successDescription: '200',
    })
    .input(
      type({
        series_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        season_number: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(
      type({
        'id?': 'number.integer',
        'freebase_mid?': 'string',
        'freebase_id?': 'string',
        'tvdb_id?': 'number.integer',
        'tvrage_id?': 'unknown',
        'wikidata_id?': 'string',
      }),
    ),
  get3TvSeriesIdSeasonSeasonNumberImages: oc
    .route({
      method: 'GET',
      path: '/3/tv/{series_id}/season/{season_number}/images',
      summary: 'Images',
      description: 'Get the images that belong to a TV season.',
      successDescription: '200',
    })
    .input(
      type({
        series_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        season_number: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'include_image_language?': type('string'),
        'language?': type('string'),
      }),
    )
    .output(
      type({
        'id?': 'number.integer',
        'posters?': type(
          type({
            'aspect_ratio?': 'number',
            'height?': 'number.integer',
            'iso_639_1?': 'string',
            'file_path?': 'string',
            'vote_average?': 'number',
            'vote_count?': 'number.integer',
            'width?': 'number.integer',
          }),
        ).array(),
      }),
    ),
  get3TvSeriesIdSeasonSeasonNumberTranslations: oc
    .route({
      method: 'GET',
      path: '/3/tv/{series_id}/season/{season_number}/translations',
      summary: 'Translations',
      description: 'Get the translations for a TV season.',
      successDescription: '200',
    })
    .input(
      type({
        series_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        season_number: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(
      type({
        'id?': 'number.integer',
        'translations?': type(
          type({
            'iso_3166_1?': 'string',
            'iso_639_1?': 'string',
            'name?': 'string',
            'english_name?': 'string',
            'data?': type({ 'name?': 'string', 'overview?': 'string' }),
          }),
        ).array(),
      }),
    ),
  get3TvSeriesIdSeasonSeasonNumberVideos: oc
    .route({
      method: 'GET',
      path: '/3/tv/{series_id}/season/{season_number}/videos',
      summary: 'Videos',
      description: 'Get the videos that belong to a TV season.',
      successDescription: '200',
    })
    .input(
      type({
        series_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        season_number: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'include_video_language?': type('string'),
        'language?': type('string'),
      }),
    )
    .output(
      type({
        'id?': 'number.integer',
        'results?': type(
          type({
            'iso_639_1?': 'string',
            'iso_3166_1?': 'string',
            'name?': 'string',
            'key?': 'string',
            'site?': 'string',
            'size?': 'number.integer',
            'type?': 'string',
            'official?': 'boolean',
            'published_at?': 'string',
            'id?': 'string',
          }),
        ).array(),
      }),
    ),
  get3TvSeriesIdSeasonSeasonNumberWatchProviders: oc
    .route({
      method: 'GET',
      path: '/3/tv/{series_id}/season/{season_number}/watch/providers',
      summary: 'Watch Providers',
      description: 'Get the list of streaming providers we have for a TV season.',
      successDescription: '200',
    })
    .input(
      type({
        series_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        season_number: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'language?': type('string'),
      }),
    )
    .output(
      type({
        'id?': 'number.integer',
        'results?': type({
          'AD?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'AE?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'AG?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'AR?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'AT?': type({
            'link?': 'string',
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'AU?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'BA?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'BB?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'BE?': type({
            'link?': 'string',
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'BG?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'BH?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'BO?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'BR?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'BS?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'BZ?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'CA?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'CH?': type({
            'link?': 'string',
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'CI?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'CL?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'CM?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'CO?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'CR?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'CZ?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'DE?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'DK?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'DO?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'EC?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'EG?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'ES?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'FI?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'FR?': type({
            'link?': 'string',
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'GB?': type({
            'link?': 'string',
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'GG?': type({
            'link?': 'string',
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'GQ?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'GT?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'GY?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'HK?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'HN?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'HR?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'HU?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'ID?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'IE?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'IN?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'IQ?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'IT?': type({
            'link?': 'string',
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'JM?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'JO?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'JP?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'rent?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'KE?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'LB?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'LC?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'MC?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'MD?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'ME?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'MG?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'MK?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'ML?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'MU?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'MX?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'MY?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'MZ?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'NE?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'NG?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'NI?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'NL?': type({
            'link?': 'string',
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'NO?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'NZ?': type({
            'link?': 'string',
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'OM?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'PA?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'PE?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'PH?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'PL?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'PT?': type({
            'link?': 'string',
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'PY?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'QA?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'RO?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'RS?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'RU?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'SA?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'SC?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'SE?': type({
            'link?': 'string',
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'SG?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'SI?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'SK?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'SN?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'SV?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'TC?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'TD?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'TH?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'TR?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'TT?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'TW?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'US?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'UY?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'VE?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'ZA?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'ZM?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'ZW?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
        }),
      }),
    ),
  get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumber: oc
    .route({
      method: 'GET',
      path: '/3/tv/{series_id}/season/{season_number}/episode/{episode_number}',
      summary: 'Details',
      description: 'Query the details of a TV episode.',
      successDescription: '200',
    })
    .input(
      type({
        series_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        season_number: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        episode_number: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'append_to_response?': type('string'),
        'language?': type('string'),
      }),
    )
    .output(
      type({
        'air_date?': 'string',
        'crew?': type(
          type({
            'department?': 'string',
            'job?': 'string',
            'credit_id?': 'string',
            'adult?': 'boolean',
            'gender?': 'number.integer',
            'id?': 'number.integer',
            'known_for_department?': 'string',
            'name?': 'string',
            'original_name?': 'string',
            'popularity?': 'number',
            'profile_path?': 'string',
          }),
        ).array(),
        'episode_number?': 'number.integer',
        'guest_stars?': type(
          type({
            'character?': 'string',
            'credit_id?': 'string',
            'order?': 'number.integer',
            'adult?': 'boolean',
            'gender?': 'number.integer',
            'id?': 'number.integer',
            'known_for_department?': 'string',
            'name?': 'string',
            'original_name?': 'string',
            'popularity?': 'number',
            'profile_path?': 'string',
          }),
        ).array(),
        'name?': 'string',
        'overview?': 'string',
        'id?': 'number.integer',
        'production_code?': 'string',
        'runtime?': 'number.integer',
        'season_number?': 'number.integer',
        'still_path?': 'string',
        'vote_average?': 'number',
        'vote_count?': 'number.integer',
      }),
    ),
  get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberAccountStates: oc
    .route({
      method: 'GET',
      path: '/3/tv/{series_id}/season/{season_number}/episode/{episode_number}/account_states',
      summary: 'Account States',
      description: 'Get the rating, watchlist and favourite status.',
      successDescription: '200',
    })
    .input(
      type({
        series_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        season_number: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        episode_number: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'session_id?': type('string'),
        'guest_session_id?': type('string'),
      }),
    )
    .output(
      type({
        'id?': 'number.integer',
        'favorite?': 'boolean',
        'rated?': type({ 'value?': 'number.integer' }),
        'watchlist?': 'boolean',
      }),
    ),
  get3TvEpisodeEpisodeIdChanges: oc
    .route({
      method: 'GET',
      path: '/3/tv/episode/{episode_id}/changes',
      summary: 'Changes',
      description: 'Get the recent changes for a TV episode.',
      successDescription: '200',
    })
    .input(
      type({
        episode_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(
      type({
        'changes?': type(
          type({
            'key?': 'string',
            'items?': type(
              type({ 'id?': 'string', 'action?': 'string', 'time?': 'string', 'value?': 'string' }),
            ).array(),
          }),
        ).array(),
      }),
    ),
  get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberCredits: oc
    .route({
      method: 'GET',
      path: '/3/tv/{series_id}/season/{season_number}/episode/{episode_number}/credits',
      summary: 'Credits',
      successDescription: '200',
    })
    .input(
      type({
        series_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        season_number: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        episode_number: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'language?': type('string'),
      }),
    )
    .output(
      type({
        'cast?': type(
          type({
            'adult?': 'boolean',
            'gender?': 'number.integer',
            'id?': 'number.integer',
            'known_for_department?': 'string',
            'name?': 'string',
            'original_name?': 'string',
            'popularity?': 'number',
            'profile_path?': 'string',
            'character?': 'string',
            'credit_id?': 'string',
            'order?': 'number.integer',
          }),
        ).array(),
        'crew?': type(
          type({
            'department?': 'string',
            'job?': 'string',
            'credit_id?': 'string',
            'adult?': 'boolean',
            'gender?': 'number.integer',
            'id?': 'number.integer',
            'known_for_department?': 'string',
            'name?': 'string',
            'original_name?': 'string',
            'popularity?': 'number',
            'profile_path?': 'string',
          }),
        ).array(),
        'guest_stars?': type(
          type({
            'character?': 'string',
            'credit_id?': 'string',
            'order?': 'number.integer',
            'adult?': 'boolean',
            'gender?': 'number.integer',
            'id?': 'number.integer',
            'known_for_department?': 'string',
            'name?': 'string',
            'original_name?': 'string',
            'popularity?': 'number',
            'profile_path?': 'string',
          }),
        ).array(),
        'id?': 'number.integer',
      }),
    ),
  get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberExternalIds: oc
    .route({
      method: 'GET',
      path: '/3/tv/{series_id}/season/{season_number}/episode/{episode_number}/external_ids',
      summary: 'External IDs',
      description: 'Get a list of external IDs that have been added to a TV episode.',
      successDescription: '200',
    })
    .input(
      type({
        series_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        season_number: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        episode_number: type('string'),
      }),
    )
    .output(
      type({
        'id?': 'number.integer',
        'imdb_id?': 'string',
        'freebase_mid?': 'string',
        'freebase_id?': 'string',
        'tvdb_id?': 'number.integer',
        'tvrage_id?': 'number.integer',
        'wikidata_id?': 'string',
      }),
    ),
  get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberImages: oc
    .route({
      method: 'GET',
      path: '/3/tv/{series_id}/season/{season_number}/episode/{episode_number}/images',
      summary: 'Images',
      description: 'Get the images that belong to a TV episode.',
      successDescription: '200',
    })
    .input(
      type({
        series_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        season_number: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        episode_number: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'include_image_language?': type('string'),
        'language?': type('string'),
      }),
    )
    .output(
      type({
        'id?': 'number.integer',
        'stills?': type(
          type({
            'aspect_ratio?': 'number',
            'height?': 'number.integer',
            'iso_639_1?': 'unknown',
            'file_path?': 'string',
            'vote_average?': 'number',
            'vote_count?': 'number.integer',
            'width?': 'number.integer',
          }),
        ).array(),
      }),
    ),
  get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberTranslations: oc
    .route({
      method: 'GET',
      path: '/3/tv/{series_id}/season/{season_number}/episode/{episode_number}/translations',
      summary: 'Translations',
      description: 'Get the translations that have been added to a TV episode.',
      successDescription: '200',
    })
    .input(
      type({
        series_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        season_number: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        episode_number: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(
      type({
        'id?': 'number.integer',
        'translations?': type(
          type({
            'iso_3166_1?': 'string',
            'iso_639_1?': 'string',
            'name?': 'string',
            'english_name?': 'string',
            'data?': type({ 'name?': 'string', 'overview?': 'string' }),
          }),
        ).array(),
      }),
    ),
  get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberVideos: oc
    .route({
      method: 'GET',
      path: '/3/tv/{series_id}/season/{season_number}/episode/{episode_number}/videos',
      summary: 'Videos',
      description: 'Get the videos that belong to a TV episode.',
      successDescription: '200',
    })
    .input(
      type({
        series_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        season_number: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        episode_number: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'include_video_language?': type('string'),
        'language?': type('string'),
      }),
    )
    .output(
      type({
        'id?': 'number.integer',
        'results?': type(
          type({
            'iso_639_1?': 'string',
            'iso_3166_1?': 'string',
            'name?': 'string',
            'key?': 'string',
            'site?': 'string',
            'size?': 'number.integer',
            'type?': 'string',
            'official?': 'boolean',
            'published_at?': 'string',
            'id?': 'string',
          }),
        ).array(),
      }),
    ),
  post3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberRating: oc
    .route({
      method: 'POST',
      path: '/3/tv/{series_id}/season/{season_number}/episode/{episode_number}/rating',
      summary: 'Add Rating',
      description: 'Rate a TV episode and save it to your rated list.',
      successDescription: '200',
    })
    .input(
      type({
        series_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        season_number: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        episode_number: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'guest_session_id?': type('string'),
        'session_id?': type('string'),
        RAW_BODY: type('string'),
      }),
    )
    .output(type({ 'status_code?': 'number.integer', 'status_message?': 'string' })),
  delete3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberRating: oc
    .route({
      method: 'DELETE',
      path: '/3/tv/{series_id}/season/{season_number}/episode/{episode_number}/rating',
      summary: 'Delete Rating',
      description: 'Delete your rating on a TV episode.',
      successDescription: '200',
    })
    .input(
      type({
        series_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        season_number: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        episode_number: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'guest_session_id?': type('string'),
        'session_id?': type('string'),
      }),
    )
    .output(type({ 'status_code?': 'number.integer', 'status_message?': 'string' })),
  get3TvEpisodeGroupTvEpisodeGroupId: oc
    .route({
      method: 'GET',
      path: '/3/tv/episode_group/{tv_episode_group_id}',
      summary: 'Details',
      description: 'Get the details of a TV episode group.',
      successDescription: '200',
    })
    .input(type({ tv_episode_group_id: type('string') }))
    .output(
      type({
        'description?': 'string',
        'episode_count?': 'number.integer',
        'group_count?': 'number.integer',
        'groups?': type(
          type({
            'id?': 'string',
            'name?': 'string',
            'order?': 'number.integer',
            'episodes?': type(
              type({
                'air_date?': 'string',
                'episode_number?': 'number.integer',
                'id?': 'number.integer',
                'name?': 'string',
                'overview?': 'string',
                'production_code?': 'string',
                'runtime?': 'unknown',
                'season_number?': 'number.integer',
                'show_id?': 'number.integer',
                'still_path?': 'string',
                'vote_average?': 'number',
                'vote_count?': 'number.integer',
                'order?': 'number.integer',
              }),
            ).array(),
            'locked?': 'boolean',
          }),
        ).array(),
        'id?': 'string',
        'name?': 'string',
        'network?': type({
          'id?': 'number.integer',
          'logo_path?': 'string',
          'name?': 'string',
          'origin_country?': 'string',
        }),
        'type?': 'number.integer',
      }),
    ),
  get3WatchProvidersRegions: oc
    .route({
      method: 'GET',
      path: '/3/watch/providers/regions',
      summary: 'Available Regions',
      description: 'Get the list of the countries we have watch provider (OTT/streaming) data for.',
      successDescription: '200',
    })
    .input(type({ 'language?': type('string') }))
    .output(
      type({
        'results?': type(
          type({ 'iso_3166_1?': 'string', 'english_name?': 'string', 'native_name?': 'string' }),
        ).array(),
      }),
    ),
  get3WatchProvidersMovie: oc
    .route({
      method: 'GET',
      path: '/3/watch/providers/movie',
      summary: 'Movie Providers',
      description: 'Get the list of streaming providers we have for movies.',
      successDescription: '200',
    })
    .input(type({ 'language?': type('string'), 'watch_region?': type('string') }))
    .output(
      type({
        'results?': type(
          type({
            'display_priorities?': type({
              'CA?': 'number.integer',
              'AE?': 'number.integer',
              'AR?': 'number.integer',
              'AT?': 'number.integer',
              'AU?': 'number.integer',
              'BE?': 'number.integer',
              'BO?': 'number.integer',
              'BR?': 'number.integer',
              'BG?': 'number.integer',
              'CH?': 'number.integer',
              'CL?': 'number.integer',
              'CO?': 'number.integer',
              'CR?': 'number.integer',
              'CZ?': 'number.integer',
              'DE?': 'number.integer',
              'DK?': 'number.integer',
              'EC?': 'number.integer',
              'EE?': 'number.integer',
              'EG?': 'number.integer',
              'ES?': 'number.integer',
              'FI?': 'number.integer',
              'FR?': 'number.integer',
              'GB?': 'number.integer',
              'GR?': 'number.integer',
              'GT?': 'number.integer',
              'HK?': 'number.integer',
              'HN?': 'number.integer',
              'HU?': 'number.integer',
              'ID?': 'number.integer',
              'IE?': 'number.integer',
              'IN?': 'number.integer',
              'IT?': 'number.integer',
              'JP?': 'number.integer',
              'LT?': 'number.integer',
              'LV?': 'number.integer',
              'MX?': 'number.integer',
              'MY?': 'number.integer',
              'NL?': 'number.integer',
              'NO?': 'number.integer',
              'NZ?': 'number.integer',
              'PE?': 'number.integer',
              'PH?': 'number.integer',
              'PL?': 'number.integer',
              'PT?': 'number.integer',
              'PY?': 'number.integer',
              'RU?': 'number.integer',
              'SA?': 'number.integer',
              'SE?': 'number.integer',
              'SG?': 'number.integer',
              'SK?': 'number.integer',
              'TH?': 'number.integer',
              'TR?': 'number.integer',
              'TW?': 'number.integer',
              'US?': 'number.integer',
              'VE?': 'number.integer',
              'ZA?': 'number.integer',
              'SI?': 'number.integer',
              'CV?': 'number.integer',
              'GH?': 'number.integer',
              'MU?': 'number.integer',
              'MZ?': 'number.integer',
              'UG?': 'number.integer',
              'IL?': 'number.integer',
            }),
            'display_priority?': 'number.integer',
            'logo_path?': 'string',
            'provider_name?': 'string',
            'provider_id?': 'number.integer',
          }),
        ).array(),
      }),
    ),
  get3WatchProvidersTv: oc
    .route({
      method: 'GET',
      path: '/3/watch/providers/tv',
      summary: 'TV Providers',
      description: 'Get the list of streaming providers we have for TV shows.',
      successDescription: '200',
    })
    .input(type({ 'language?': type('string'), 'watch_region?': type('string') }))
    .output(
      type({
        'results?': type(
          type({
            'display_priorities?': type({
              'CA?': 'number.integer',
              'AE?': 'number.integer',
              'AR?': 'number.integer',
              'AT?': 'number.integer',
              'AU?': 'number.integer',
              'BE?': 'number.integer',
              'BO?': 'number.integer',
              'BR?': 'number.integer',
              'BG?': 'number.integer',
              'CH?': 'number.integer',
              'CL?': 'number.integer',
              'CO?': 'number.integer',
              'CR?': 'number.integer',
              'CZ?': 'number.integer',
              'DE?': 'number.integer',
              'DK?': 'number.integer',
              'EC?': 'number.integer',
              'EE?': 'number.integer',
              'EG?': 'number.integer',
              'ES?': 'number.integer',
              'FI?': 'number.integer',
              'FR?': 'number.integer',
              'GB?': 'number.integer',
              'GR?': 'number.integer',
              'GT?': 'number.integer',
              'HK?': 'number.integer',
              'HN?': 'number.integer',
              'HU?': 'number.integer',
              'ID?': 'number.integer',
              'IE?': 'number.integer',
              'IN?': 'number.integer',
              'IT?': 'number.integer',
              'JP?': 'number.integer',
              'LT?': 'number.integer',
              'LV?': 'number.integer',
              'MX?': 'number.integer',
              'MY?': 'number.integer',
              'NL?': 'number.integer',
              'NO?': 'number.integer',
              'NZ?': 'number.integer',
              'PE?': 'number.integer',
              'PH?': 'number.integer',
              'PL?': 'number.integer',
              'PT?': 'number.integer',
              'PY?': 'number.integer',
              'RU?': 'number.integer',
              'SA?': 'number.integer',
              'SE?': 'number.integer',
              'SG?': 'number.integer',
              'SK?': 'number.integer',
              'TH?': 'number.integer',
              'TR?': 'number.integer',
              'TW?': 'number.integer',
              'US?': 'number.integer',
              'VE?': 'number.integer',
              'ZA?': 'number.integer',
              'SI?': 'number.integer',
              'CV?': 'number.integer',
              'GH?': 'number.integer',
              'MU?': 'number.integer',
              'MZ?': 'number.integer',
              'UG?': 'number.integer',
              'IL?': 'number.integer',
            }),
            'display_priority?': 'number.integer',
            'logo_path?': 'string',
            'provider_name?': 'string',
            'provider_id?': 'number.integer',
          }),
        ).array(),
      }),
    ),
}
