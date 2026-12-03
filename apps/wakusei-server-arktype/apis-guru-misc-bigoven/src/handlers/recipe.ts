import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  API2ControllersWebAPIImagesControllerRecipePhotosResponseSchema,
  API2ResultSchema,
  BigOvenModelAPI2RecipeNoteSchema,
  BigOvenModelAPI2RecipeSchema,
  BigOvenModelAPI2RecipeSearchResultSchema,
  BigOvenModelAPIImageSchema,
  BigOvenModelAPIRecipeNoteListSchema,
  BigOvenModelAPIRecipeNoteSchema,
  BigOvenModelAPIRecipeSchema,
  BigOvenModelAPIReplySchema,
  BigOvenModelAPIReviewSchema,
  BigOvenModelRecipeCategorySchema,
  BigOvenModelRecipeInfoTinySchema,
  BigOvenResultSchema,
  SystemObjectSchema,
} from '../components'

export const postRecipe = os
  .route({ method: 'POST', path: '/recipe', tags: ['Recipe'], summary: 'Add a new recipe' })
  .input(BigOvenModelAPIRecipeSchema)
  .output(BigOvenModelAPIRecipeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRecipe = os
  .route({ method: 'PUT', path: '/recipe', tags: ['Recipe'], summary: 'Update a recipe' })
  .input(BigOvenModelAPIRecipeSchema)
  .output(BigOvenModelAPIRecipeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRecipeAutocomplete = os
  .route({
    method: 'GET',
    path: '/recipe/autocomplete',
    tags: ['Recipe'],
    summary:
      'Given a query, return recipe titles starting with query. Query must be at least 3 chars in length.',
  })
  .input(
    type({
      query: type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(type('string[]'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRecipeAutocompleteAll = os
  .route({
    method: 'GET',
    path: '/recipe/autocomplete/all',
    tags: ['Recipe'],
    summary: 'Automatics the complete all recipes.',
  })
  .input(
    type({
      query: type('string'),
      limit: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(type(BigOvenModelRecipeInfoTinySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRecipeAutocompleteMine = os
  .route({
    method: 'GET',
    path: '/recipe/autocomplete/mine',
    tags: ['Recipe'],
    summary: 'Automatics the complete my recipes.',
  })
  .input(
    type({
      query: type('string'),
      limit: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(type(BigOvenModelRecipeInfoTinySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRecipeCategories = os
  .route({
    method: 'GET',
    path: '/recipe/categories',
    tags: ['Recipe'],
    summary:
      'Get a list of recipe categories (the ID field can be used for include_cat in search parameters)',
  })
  .output(type(BigOvenModelRecipeCategorySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRecipeGetActiveRecipe = os
  .route({
    method: 'GET',
    path: '/recipe/get/active/recipe',
    tags: ['Recipe'],
    summary: 'Returns last active recipe for the user',
  })
  .input(type({ userName: type('string') }))
  .output(BigOvenResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRecipeGetSavedStep = os
  .route({
    method: 'POST',
    path: '/recipe/get/saved/step',
    tags: ['Recipe'],
    summary: 'Gets recipe single step as text',
  })
  .input(
    type({
      userName: type('string'),
      recipeId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      stepId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(type('string'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRecipeGetStepNumber = os
  .route({
    method: 'POST',
    path: '/recipe/get/step/number',
    tags: ['Recipe'],
    summary: 'Returns stored step number and number of steps in recipe',
  })
  .input(
    type({
      userName: type('string'),
      recipeId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(API2ResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRecipePhotosPending = os
  .route({
    method: 'GET',
    path: '/recipe/photos/pending',
    tags: ['Images'],
    summary: 'Gets the pending by user.',
  })
  .output(API2ControllersWebAPIImagesControllerRecipePhotosResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRecipePostStep = os
  .route({
    method: 'POST',
    path: '/recipe/post/step',
    tags: ['Recipe'],
    summary: 'Stores recipe step number and returns saved step data',
  })
  .input(
    type({
      userName: type('string'),
      recipeId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      stepId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(BigOvenResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRecipeReviewRepliesReplyId = os
  .route({
    method: 'PUT',
    path: '/recipe/review/replies/{replyId}',
    tags: ['Review'],
    summary:
      'Update (PUT) a reply to a given review. Authenticated user must be the original one that posted the reply.',
  })
  .input(
    type({
      replyId: type('string'),
      'Comment?': type('string').describe(
        'The comment. If mentioning any user(s) (optional), include them as @username in the text body. Do not use @ symbol for anything but mentioning @usernames.',
      ),
    }),
  )
  .output(BigOvenModelAPIReplySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRecipeReviewRepliesReplyId = os
  .route({
    method: 'DELETE',
    path: '/recipe/review/replies/{replyId}',
    tags: ['Review'],
    summary:
      'DELETE a reply to a given review. Authenticated user must be the one who originally posted the reply.',
  })
  .input(type({ replyId: type('string') }))
  .output(SystemObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRecipeReviewReviewId = os
  .route({
    method: 'GET',
    path: '/recipe/review/{reviewId}',
    tags: ['Review'],
    summary:
      'Get a given review by string-style ID. This will return a payload with FeaturedReply, ReplyCount.\r\n            Recommended display is to list top-level reviews with one featured reply underneath. \r\n            Currently, the FeaturedReply is the most recent one for that rating.',
  })
  .input(type({ reviewId: type('string') }))
  .output(BigOvenModelAPIReviewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRecipeReviewReviewId = os
  .route({
    method: 'PUT',
    path: '/recipe/review/{reviewId}',
    tags: ['Review'],
    summary: 'Update a given top-level review.',
  })
  .input(
    type({
      reviewId: type('string'),
      'ActiveMinutes?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe(
        'How many minutes of ACTIVE time (i.e., actively working on the recipe, not waiting for rising, baking, etc.) did it \r\n            demand of the cook? Optional.',
      ),
      'Comment?': type('string').describe('The notes'),
      'MakeAgain?': type('string').describe('"yes" or "no"'),
      'StarRating?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        '1, 2, 3, 4, or 5',
      ),
      'TotalMinutes?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe('How long, start to finish, in minutes (integer) did it take? Optional.'),
    }),
  )
  .output(BigOvenModelAPIReviewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRecipeReviewReviewIdReplies = os
  .route({
    method: 'GET',
    path: '/recipe/review/{reviewId}/replies',
    tags: ['Review'],
    summary: 'Get a paged list of replies for a given review.',
  })
  .input(
    type({
      reviewId: type('string'),
      'pg?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'rpp?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(type(BigOvenModelAPIReplySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRecipeReviewReviewIdReplies = os
  .route({
    method: 'POST',
    path: '/recipe/review/{reviewId}/replies',
    tags: ['Review'],
    summary:
      'POST a reply to a given review. The date will be set by server. Note that replies no longer have star ratings, only top-level reviews do.',
  })
  .input(
    type({
      reviewId: type('string'),
      'Comment?': type('string').describe(
        'The comment. If mentioning any user(s) (optional), include them as @username in the text body. Do not use @ symbol for anything but mentioning @usernames.',
      ),
    }),
  )
  .output(BigOvenModelAPIReplySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRecipeScan = os
  .route({
    method: 'POST',
    path: '/recipe/scan',
    tags: ['Recipe'],
    summary:
      'POST an image as a new RecipeScan request\r\n                1)  Fetch the filename -- DONE\r\n                2)  Copy it to the pics/scan folder - ENSURE NO NAMING COLLISIONS -- DONE\r\n                3)  Create 120 thumbnail size  in pics/scan/120 -- DONE\r\n                4)  Insert the CloudTasks record\r\n                5)  Create the HIT\r\n                6)  Update the CloudTasks record with the HIT ID\r\n                7)  Email the requesing user\r\n                8)  Call out to www.bigoven.com to fetch the image and re-create the thumbnail',
    successStatus: 201,
  })
  .input(
    type({
      'test?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'devicetype?': type('string'),
      'lat?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'lng?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRecipeStepsId = os
  .route({
    method: 'GET',
    path: '/recipe/steps/{id}',
    tags: ['Recipe'],
    summary:
      'Return full Recipe detail with steps. Returns 403 if the recipe is owned by someone else.',
  })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'prefetch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(BigOvenModelAPI2RecipeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRecipeId = os
  .route({
    method: 'GET',
    path: '/recipe/{id}',
    tags: ['Recipe'],
    summary: 'Return full Recipe detail. Returns 403 if the recipe is owned by someone else.',
  })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'prefetch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(BigOvenModelAPI2RecipeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRecipeId = os
  .route({
    method: 'DELETE',
    path: '/recipe/{id}',
    tags: ['Recipe'],
    summary: 'Delete a Recipe (you must be authenticated as an owner of the recipe)',
  })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(SystemObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRecipeIdZap = os
  .route({ method: 'GET', path: '/recipe/{id}/zap', tags: ['Recipe'], summary: 'Zaps the recipe.' })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(SystemObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRecipeRecipeIdFeedback = os
  .route({
    method: 'POST',
    path: '/recipe/{recipeId}/feedback',
    tags: ['Recipe'],
    summary: 'Feedback on a Recipe -- for internal BigOven editors',
  })
  .input(
    type({
      recipeId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'feedback?': type('string'),
    }),
  )
  .output(SystemObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRecipeRecipeIdImage = os
  .route({
    method: 'POST',
    path: '/recipe/{recipeId}/image',
    tags: ['Images'],
    summary:
      'POST: /recipe/{recipeId}/image?lat=42&amp;lng=21&amp;caption=this%20is%20my%20caption\r\n             \r\n             Note that caption, lng and lat are all optional, but must go on the request URI as params because this endpoint\r\n             needs a multipart/mime content header and will not parse JSON in the body along with it.\r\n            \r\n             Testing with Postman (validated 11/20/2015):\r\n             1) Remove the Content-Type header; add authentication information\r\n             2) On the request, click Body and choose "form-data", then add a line item with "key" column set to "file" and on the right,\r\n             change the type of the input from Text to File.  Browse and choose a JPG.',
    successDescription: 'Success',
  })
  .input(
    type({
      recipeId: type('string'),
      'caption?': type('string'),
      'lat?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'lng?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .output(SystemObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRecipeRecipeIdImages = os
  .route({
    method: 'GET',
    path: '/recipe/{recipeId}/images',
    tags: ['Images'],
    summary: 'Get all the images for a recipe. DEPRECATED. Please use /recipe/{recipeId}/photos.',
  })
  .input(
    type({
      recipeId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(type(BigOvenModelAPIImageSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRecipeRecipeIdNote = os
  .route({
    method: 'POST',
    path: '/recipe/{recipeId}/note',
    tags: ['Note'],
    summary: 'HTTP POST a new note into the system.',
  })
  .input(
    type({
      recipeId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'CreationDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Gets or sets the creation date.'),
      'Date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Gets or sets the date.'),
      'DateDT?': type('string').describe('Gets or sets the date dt.'),
      'GUID?': type('string').describe('Gets or sets the unique identifier.'),
      'ID?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'Gets or sets the identifier.',
      ),
      'Notes?': type('string').describe('Gets or sets the notes.'),
      'People?': type('string').describe('Gets or sets the people.'),
      'RecipeID?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'Gets or sets the recipe identifier.',
      ),
      'UserID?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'Gets or sets the user identifier.',
      ),
      'Variations?': type('string').describe('Gets or sets the variations.'),
    }),
  )
  .output(BigOvenModelAPI2RecipeNoteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRecipeRecipeIdNoteNoteId = os
  .route({
    method: 'GET',
    path: '/recipe/{recipeId}/note/{noteId}',
    tags: ['Note'],
    summary:
      "Get a given note. Make sure you're passing authentication information in the header for the user who owns the note.",
  })
  .input(
    type({
      recipeId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      noteId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(BigOvenModelAPIRecipeNoteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRecipeRecipeIdNoteNoteId = os
  .route({
    method: 'PUT',
    path: '/recipe/{recipeId}/note/{noteId}',
    tags: ['Note'],
    summary: 'HTTP PUT (update) a Recipe note (RecipeNote).',
  })
  .input(
    type({
      recipeId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      noteId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'CreationDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Gets or sets the creation date.'),
      'Date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Gets or sets the date.'),
      'DateDT?': type('string').describe('Gets or sets the date dt.'),
      'GUID?': type('string').describe('Gets or sets the unique identifier.'),
      'ID?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'Gets or sets the identifier.',
      ),
      'Notes?': type('string').describe('Gets or sets the notes.'),
      'People?': type('string').describe('Gets or sets the people.'),
      'RecipeID?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'Gets or sets the recipe identifier.',
      ),
      'UserID?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'Gets or sets the user identifier.',
      ),
      'Variations?': type('string').describe('Gets or sets the variations.'),
    }),
  )
  .output(BigOvenModelAPIRecipeNoteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRecipeRecipeIdNoteNoteId = os
  .route({
    method: 'DELETE',
    path: '/recipe/{recipeId}/note/{noteId}',
    tags: ['Note'],
    summary: 'Delete a review\r\n                do a DELETE Http request of /note/{ID}',
  })
  .input(
    type({
      recipeId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      noteId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(SystemObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRecipeRecipeIdNotes = os
  .route({
    method: 'GET',
    path: '/recipe/{recipeId}/notes',
    tags: ['Note'],
    summary: 'recipe/100/notes',
  })
  .input(
    type({
      recipeId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pg?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'rpp?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(BigOvenModelAPIRecipeNoteListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRecipeRecipeIdPhotos = os
  .route({
    method: 'GET',
    path: '/recipe/{recipeId}/photos',
    tags: ['Images'],
    summary: 'Get all the photos for a recipe',
  })
  .input(
    type({
      recipeId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pg?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'rpp?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(API2ControllersWebAPIImagesControllerRecipePhotosResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRecipeRecipeIdRelated = os
  .route({
    method: 'GET',
    path: '/recipe/{recipeId}/related',
    tags: ['Recipe'],
    summary: 'Get recipes related to the given recipeId',
  })
  .input(
    type({
      recipeId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pg?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'rpp?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(BigOvenModelAPI2RecipeSearchResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRecipeRecipeIdReview = os
  .route({
    method: 'GET',
    path: '/recipe/{recipeId}/review',
    tags: ['Review'],
    summary:
      'Get *my* review for the recipe {recipeId}, where "me" is determined by standard authentication headers',
  })
  .input(
    type({
      recipeId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(BigOvenModelAPIReviewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRecipeRecipeIdReview = os
  .route({
    method: 'POST',
    path: '/recipe/{recipeId}/review',
    tags: ['Review'],
    summary:
      'Add a new review. Only one review can be provided per {userId, recipeId} pair. Otherwise your review will be updated.',
  })
  .input(
    type({
      recipeId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'ActiveMinutes?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe(
        'How many minutes of ACTIVE time (i.e., actively working on the recipe, not waiting for rising, baking, etc.) did it \r\n            demand of the cook? Optional.',
      ),
      'Comment?': type('string').describe('The notes'),
      'MakeAgain?': type('string').describe('"yes" or "no"'),
      'StarRating?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        '1, 2, 3, 4, or 5',
      ),
      'TotalMinutes?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe('How long, start to finish, in minutes (integer) did it take? Optional.'),
    }),
  )
  .output(SystemObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRecipeRecipeIdReviewReviewId = os
  .route({
    method: 'GET',
    path: '/recipe/{recipeId}/review/{reviewId}',
    tags: ['Review'],
    summary:
      'Get a given review - DEPRECATED. See recipe/review/{reviewId} for the current usage.\r\n            Beginning in January 2017, BigOven moded from an integer-based ID system to a GUID-style string-based ID system for reviews and replies.\r\n            We are also supporting more of a "Google Play" style model for Reviews and Replies. That is, there are top-level Reviews and then\r\n            an unlimited list of replies (which do not carry star ratings) underneath existing reviews. Also, a given user can only have one review \r\n            per recipe. Existing legacy endpoints will continue to work, but we strongly recommend you migrate to using the newer endpoints listed\r\n            which do NOT carry the "DEPRECATED" flag.',
  })
  .input(
    type({
      reviewId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      recipeId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(BigOvenModelAPIReviewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRecipeRecipeIdReviewReviewId = os
  .route({
    method: 'PUT',
    path: '/recipe/{recipeId}/review/{reviewId}',
    tags: ['Review'],
    summary:
      'HTTP PUT (update) a recipe review. DEPRECATED. Please see recipe/review/{reviewId} PUT for the new endpoint.\r\n            We are moving to a string-based primary key system, no longer integers, for reviews and replies.',
  })
  .input(
    type({
      reviewId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      recipeId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'ActiveMinutes?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'Comment?': type('string'),
      'GUID?': type('string'),
      'MakeAgain?': type('string'),
      'ParentID?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'StarRating?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'TotalMinutes?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(BigOvenModelAPIReviewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRecipeRecipeIdReviewReviewId = os
  .route({
    method: 'DELETE',
    path: '/recipe/{recipeId}/review/{reviewId}',
    tags: ['Review'],
    summary:
      'DEPRECATED! - Deletes a review by recipeId and reviewId. Please use recipe/review/{reviewId} instead.',
  })
  .input(
    type({
      recipeId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      reviewId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(SystemObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRecipeRecipeIdReviews = os
  .route({
    method: 'GET',
    path: '/recipe/{recipeId}/reviews',
    tags: ['Review'],
    summary:
      'Get paged list of reviews for a recipe. Each review will have at most one FeaturedReply, as well as a ReplyCount.',
  })
  .input(
    type({
      recipeId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pg?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'rpp?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(type(BigOvenModelAPIReviewSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRecipeRecipeIdScans = os
  .route({
    method: 'GET',
    path: '/recipe/{recipeId}/scans',
    tags: ['Images'],
    summary: 'Gets a list of RecipeScan images for the recipe. There will be at most 3 per recipe.',
  })
  .input(
    type({
      recipeId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(type(BigOvenModelAPIImageSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
