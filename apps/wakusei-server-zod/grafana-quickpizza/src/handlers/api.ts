import { os } from '@orpc/server'
import * as z from 'zod'
import {
  DoughSchema,
  IngredientSchema,
  PizzaRecommendationSchema,
  PizzaSchema,
  RatingSchema,
  RestrictionsSchema,
} from '../components'

export const postApiPizza = os
  .route({
    method: 'POST',
    path: '/api/pizza',
    tags: ['pizza'],
    summary: 'Get a pizza recommendation',
    description: 'Returns a randomly generated pizza with ingredients, tool, and calories',
    successDescription: 'Successful operation',
  })
  .input(RestrictionsSchema)
  .output(PizzaRecommendationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPizzaId = os
  .route({
    method: 'GET',
    path: '/api/pizza/{id}',
    tags: ['pizza'],
    summary: 'Get a specific pizza recommendation',
    description: 'Returns a specific pizza recommendation by ID',
    successDescription: 'Successful operation',
  })
  .input(z.object({ id: z.coerce.bigint().pipe(z.int64()) }))
  .output(PizzaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiIngredientsType = os
  .route({
    method: 'GET',
    path: '/api/ingredients/{type}',
    tags: ['pizza'],
    summary: 'Get ingredients by type',
    description: 'Returns ingredients of a specific type (olive_oil, tomato, mozzarella, topping)',
    successDescription: 'Successful operation',
  })
  .input(z.object({ type: z.enum(['olive_oil', 'tomato', 'mozzarella', 'topping']) }))
  .output(z.object({ ingredients: z.array(IngredientSchema).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiDoughs = os
  .route({
    method: 'GET',
    path: '/api/doughs',
    tags: ['pizza'],
    summary: 'Get all doughs',
    description: 'Returns all available dough types',
    successDescription: 'Successful operation',
  })
  .output(z.object({ doughs: z.array(DoughSchema).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTools = os
  .route({
    method: 'GET',
    path: '/api/tools',
    tags: ['pizza'],
    summary: 'Get all tools',
    description: 'Returns all available pizza-making tools',
    successDescription: 'Successful operation',
  })
  .output(z.object({ tools: z.array(z.string()).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRatings = os
  .route({
    method: 'GET',
    path: '/api/ratings',
    tags: ['ratings'],
    summary: 'Get all ratings by user',
    description: 'Returns all ratings made by the current user',
    successDescription: 'Successful operation',
  })
  .output(z.object({ ratings: z.array(RatingSchema).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiRatings = os
  .route({
    method: 'POST',
    path: '/api/ratings',
    tags: ['ratings'],
    summary: 'Create a new rating',
    description: 'Record a new pizza rating',
    successStatus: 201,
    successDescription: 'Rating created successfully',
  })
  .input(RatingSchema)
  .output(RatingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiRatings = os
  .route({
    method: 'DELETE',
    path: '/api/ratings',
    tags: ['ratings'],
    summary: 'Delete all ratings',
    description: 'Delete all ratings for the current user',
    successStatus: 204,
    successDescription: 'All ratings deleted successfully',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRatingsId = os
  .route({
    method: 'GET',
    path: '/api/ratings/{id}',
    tags: ['ratings'],
    summary: 'Get a specific rating',
    description: 'Get a specific rating by ID',
    successDescription: 'Successful operation',
  })
  .input(z.object({ id: z.coerce.bigint().pipe(z.int64()) }))
  .output(RatingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiRatingsId = os
  .route({
    method: 'PUT',
    path: '/api/ratings/{id}',
    tags: ['ratings'],
    summary: 'Update a rating',
    description: 'Update an existing rating',
    successDescription: 'Rating updated successfully',
  })
  .input(
    z.object({
      id: z.coerce.bigint().pipe(z.int64()),
      stars: z
        .int()
        .min(1)
        .max(5)
        .meta({ description: 'Rating score (1-5)', examples: [5] }),
      pizza_id: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'ID of the pizza being rated', examples: [1] }),
    }),
  )
  .output(RatingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiRatingsId = os
  .route({
    method: 'DELETE',
    path: '/api/ratings/{id}',
    tags: ['ratings'],
    summary: 'Delete a rating',
    description: 'Delete a rating by ID',
    successStatus: 204,
    successDescription: 'Rating deleted successfully',
  })
  .input(z.object({ id: z.coerce.bigint().pipe(z.int64()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiRatingsId = os
  .route({
    method: 'PATCH',
    path: '/api/ratings/{id}',
    tags: ['ratings'],
    summary: 'Partially update a rating',
    description: 'Partially update an existing rating',
    successDescription: 'Rating updated successfully',
  })
  .input(
    z.object({
      id: z.coerce.bigint().pipe(z.int64()),
      stars: z
        .int()
        .min(1)
        .max(5)
        .meta({ description: 'Rating score (1-5)', examples: [5] }),
      pizza_id: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'ID of the pizza being rated', examples: [1] }),
    }),
  )
  .output(RatingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiUsers = os
  .route({
    method: 'POST',
    path: '/api/users',
    tags: ['users'],
    summary: 'Register a new user',
    description: 'Create a new user account',
    successStatus: 201,
    successDescription: 'User created successfully',
  })
  .input(z.object({ username: z.string().max(32), password: z.string() }))
  .output(
    z.object({
      id: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
      username: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiUsersTokenLogin = os
  .route({
    method: 'POST',
    path: '/api/users/token/login',
    tags: ['users'],
    summary: 'User login',
    description: 'Authenticate a user and receive an auth token',
    successDescription: 'Login successful',
  })
  .input(
    z.object({
      set_cookie: z.stringbool().exactOptional(),
      username: z.string(),
      password: z.string(),
      csrf: z.string().exactOptional(),
    }),
  )
  .output(z.object({ token: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiUsersTokenLogout = os
  .route({
    method: 'POST',
    path: '/api/users/token/logout',
    tags: ['users'],
    summary: 'User logout',
    description: 'Invalidate the user token cookie',
    successDescription: 'Logout successful',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAdminLogin = os
  .route({
    method: 'POST',
    path: '/api/admin/login',
    tags: ['users'],
    summary: 'Admin login',
    description: 'Login as an administrator',
    successDescription: 'Admin login successful',
  })
  .input(z.object({ user: z.string(), password: z.string() }))
  .output(z.object({ token: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiCsrfToken = os
  .route({
    method: 'POST',
    path: '/api/csrf-token',
    tags: ['users'],
    summary: 'Get CSRF token',
    description: 'Get a CSRF token for form submissions',
    successDescription: 'CSRF token set in cookies',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiQuotes = os
  .route({
    method: 'GET',
    path: '/api/quotes',
    tags: ['pizza-text'],
    summary: 'Get pizza quotes',
    description: 'Returns a list of pizza-related quotes',
    successDescription: 'Successful operation',
  })
  .output(z.object({ quotes: z.array(z.string()).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiNames = os
  .route({
    method: 'GET',
    path: '/api/names',
    tags: ['pizza-text'],
    summary: 'Get classical names',
    description: 'Returns a list of classical names for pizza naming',
    successDescription: 'Successful operation',
  })
  .output(z.object({ names: z.array(z.string()).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAdjectives = os
  .route({
    method: 'GET',
    path: '/api/adjectives',
    tags: ['pizza-text'],
    summary: 'Get adjectives',
    description: 'Returns a list of adjectives for pizza naming',
    successDescription: 'Successful operation',
  })
  .output(z.object({ adjectives: z.array(z.string()).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiConfig = os
  .route({
    method: 'GET',
    path: '/api/config',
    tags: ['system'],
    summary: 'Get application configuration',
    description: 'Get the current application configuration',
    successDescription: 'Successful operation',
  })
  .output(z.record(z.string(), z.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiStatusStatus = os
  .route({
    method: 'GET',
    path: '/api/status/{status}',
    tags: ['httptesting'],
    summary: 'Return specific status code',
    description:
      'Returns the specified HTTP status code. The status code must be between 100 and 599 (inclusive). Any values outside this range will result in a 400 Bad Request response.',
  })
  .input(
    z.object({
      status: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(100).max(599),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiBytesN = os
  .route({
    method: 'GET',
    path: '/api/bytes/{n}',
    tags: ['httptesting'],
    summary: 'Get random bytes',
    description: 'Returns n random bytes',
    successDescription: 'Random bytes',
  })
  .input(
    z.object({
      n: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiDelayDelay = os
  .route({
    method: 'GET',
    path: '/api/delay/{delay}',
    tags: ['httptesting'],
    summary: 'Delayed response',
    description: 'Delays the response for the specified time',
    successDescription: 'Response after delay',
  })
  .input(z.object({ delay: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiGet = os
  .route({
    method: 'GET',
    path: '/api/get',
    tags: ['httptesting'],
    summary: 'Simple GET endpoint',
    description: 'Test endpoint for GET requests',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiDelete = os
  .route({
    method: 'DELETE',
    path: '/api/delete',
    tags: ['httptesting'],
    summary: 'Simple DELETE endpoint',
    description: 'Test endpoint for DELETE requests',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiPost = os
  .route({
    method: 'POST',
    path: '/api/post',
    tags: ['httptesting'],
    summary: 'Echo POST data',
    description: 'Returns the POSTed data back in the response',
    successDescription: 'Request body echoed back',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiPut = os
  .route({
    method: 'PUT',
    path: '/api/put',
    tags: ['httptesting'],
    summary: 'Echo PUT data',
    description: 'Returns the PUT data back in the response',
    successDescription: 'Request body echoed back',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiPatch = os
  .route({
    method: 'PATCH',
    path: '/api/patch',
    tags: ['httptesting'],
    summary: 'Echo PATCH data',
    description: 'Returns the PATCH data back in the response',
    successDescription: 'Request body echoed back',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiCookies = os
  .route({
    method: 'GET',
    path: '/api/cookies',
    tags: ['httptesting'],
    summary: 'Get cookies',
    description: 'Returns all the cookies sent with the request',
    successDescription: 'Cookies in the request',
  })
  .output(z.object({ cookies: z.record(z.string(), z.string()).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiCookies = os
  .route({
    method: 'POST',
    path: '/api/cookies',
    tags: ['httptesting'],
    summary: 'Set cookies',
    description: 'Sets cookies according to query parameters',
    successDescription: 'Cookies have been set',
  })
  .input(z.object({ cookieName: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiHeaders = os
  .route({
    method: 'GET',
    path: '/api/headers',
    tags: ['httptesting'],
    summary: 'Get request headers',
    description: 'Returns the headers sent with the request',
    successDescription: 'Headers in the request',
  })
  .output(z.object({ headers: z.record(z.string(), z.string()).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiBasicAuthUsernamePassword = os
  .route({
    method: 'GET',
    path: '/api/basic-auth/{username}/{password}',
    tags: ['httptesting'],
    summary: 'Basic auth test',
    description: 'Test endpoint for basic auth',
    successDescription: 'Basic auth result',
  })
  .input(z.object({ username: z.string(), password: z.string() }))
  .output(
    z.object({
      user: z.string().exactOptional(),
      password: z.string().exactOptional(),
      authenticated: z.boolean().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiJson = os
  .route({
    method: 'GET',
    path: '/api/json',
    tags: ['httptesting'],
    summary: 'Query params as JSON',
    description: 'Returns the query parameters as JSON',
    successDescription: 'Query parameters as JSON',
  })
  .input(z.object({ param: z.string().exactOptional() }))
  .output(z.record(z.string(), z.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiXml = os
  .route({
    method: 'GET',
    path: '/api/xml',
    tags: ['httptesting'],
    summary: 'Query params as XML',
    description: 'Returns the query parameters as XML',
    successDescription: 'Query parameters as XML',
  })
  .input(z.object({ param: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
