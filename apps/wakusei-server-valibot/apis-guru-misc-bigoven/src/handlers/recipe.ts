import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      query: v.string(),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(v.array(v.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRecipeAutocompleteAll = os
  .route({
    method: 'GET',
    path: '/recipe/autocomplete/all',
    tags: ['Recipe'],
    summary: 'Automatics the complete all recipes.',
  })
  .input(
    v.object({
      query: v.string(),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.array(BigOvenModelRecipeInfoTinySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRecipeAutocompleteMine = os
  .route({
    method: 'GET',
    path: '/recipe/autocomplete/mine',
    tags: ['Recipe'],
    summary: 'Automatics the complete my recipes.',
  })
  .input(
    v.object({
      query: v.string(),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.array(BigOvenModelRecipeInfoTinySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRecipeCategories = os
  .route({
    method: 'GET',
    path: '/recipe/categories',
    tags: ['Recipe'],
    summary:
      'Get a list of recipe categories (the ID field can be used for include_cat in search parameters)',
  })
  .output(v.array(BigOvenModelRecipeCategorySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRecipeGetActiveRecipe = os
  .route({
    method: 'GET',
    path: '/recipe/get/active/recipe',
    tags: ['Recipe'],
    summary: 'Returns last active recipe for the user',
  })
  .input(v.object({ userName: v.string() }))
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
    v.object({
      userName: v.string(),
      recipeId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      stepId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRecipeGetStepNumber = os
  .route({
    method: 'POST',
    path: '/recipe/get/step/number',
    tags: ['Recipe'],
    summary: 'Returns stored step number and number of steps in recipe',
  })
  .input(
    v.object({
      userName: v.string(),
      recipeId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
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
    v.object({
      userName: v.string(),
      recipeId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      stepId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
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
    v.object({
      replyId: v.string(),
      Comment: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The comment. If mentioning any user(s) (optional), include them as @username in the text body. Do not use @ symbol for anything but mentioning @usernames.',
          ),
        ),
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
  .input(v.object({ replyId: v.string() }))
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
  .input(v.object({ reviewId: v.string() }))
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
    v.object({
      reviewId: v.string(),
      ActiveMinutes: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'How many minutes of ACTIVE time (i.e., actively working on the recipe, not waiting for rising, baking, etc.) did it \r\n            demand of the cook? Optional.',
          ),
        ),
      ),
      Comment: v.optional(v.pipe(v.string(), v.description('The notes'))),
      MakeAgain: v.optional(v.pipe(v.string(), v.description('"yes" or "no"'))),
      StarRating: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('1, 2, 3, 4, or 5'),
        ),
      ),
      TotalMinutes: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('How long, start to finish, in minutes (integer) did it take? Optional.'),
        ),
      ),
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
    v.object({
      reviewId: v.string(),
      pg: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      rpp: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(v.array(BigOvenModelAPIReplySchema))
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
    v.object({
      reviewId: v.string(),
      Comment: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The comment. If mentioning any user(s) (optional), include them as @username in the text body. Do not use @ symbol for anything but mentioning @usernames.',
          ),
        ),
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
    v.object({
      test: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      devicetype: v.optional(v.string()),
      lat: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      lng: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      prefetch: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      prefetch: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(SystemObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRecipeIdZap = os
  .route({ method: 'GET', path: '/recipe/{id}/zap', tags: ['Recipe'], summary: 'Zaps the recipe.' })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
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
    v.object({
      recipeId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      feedback: v.optional(v.string()),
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
    v.object({
      recipeId: v.string(),
      caption: v.optional(v.string()),
      lat: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      lng: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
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
    v.object({
      recipeId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.array(BigOvenModelAPIImageSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRecipeRecipeIdNote = os
  .route({
    method: 'POST',
    path: '/recipe/{recipeId}/note',
    tags: ['Note'],
    summary: 'HTTP POST a new note into the system.',
  })
  .input(
    v.object({
      recipeId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      CreationDate: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Gets or sets the creation date.'),
        ),
      ),
      Date: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Gets or sets the date.'),
        ),
      ),
      DateDT: v.optional(v.pipe(v.string(), v.description('Gets or sets the date dt.'))),
      GUID: v.optional(v.pipe(v.string(), v.description('Gets or sets the unique identifier.'))),
      ID: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the identifier.'),
        ),
      ),
      Notes: v.optional(v.pipe(v.string(), v.description('Gets or sets the notes.'))),
      People: v.optional(v.pipe(v.string(), v.description('Gets or sets the people.'))),
      RecipeID: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the recipe identifier.'),
        ),
      ),
      UserID: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the user identifier.'),
        ),
      ),
      Variations: v.optional(v.pipe(v.string(), v.description('Gets or sets the variations.'))),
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
    v.object({
      recipeId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      noteId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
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
    v.object({
      recipeId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      noteId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      CreationDate: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Gets or sets the creation date.'),
        ),
      ),
      Date: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Gets or sets the date.'),
        ),
      ),
      DateDT: v.optional(v.pipe(v.string(), v.description('Gets or sets the date dt.'))),
      GUID: v.optional(v.pipe(v.string(), v.description('Gets or sets the unique identifier.'))),
      ID: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the identifier.'),
        ),
      ),
      Notes: v.optional(v.pipe(v.string(), v.description('Gets or sets the notes.'))),
      People: v.optional(v.pipe(v.string(), v.description('Gets or sets the people.'))),
      RecipeID: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the recipe identifier.'),
        ),
      ),
      UserID: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the user identifier.'),
        ),
      ),
      Variations: v.optional(v.pipe(v.string(), v.description('Gets or sets the variations.'))),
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
    v.object({
      recipeId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      noteId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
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
    v.object({
      recipeId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      pg: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      rpp: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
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
    v.object({
      recipeId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      pg: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      rpp: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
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
    v.object({
      recipeId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      pg: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      rpp: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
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
    v.object({
      recipeId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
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
    v.object({
      recipeId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      ActiveMinutes: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'How many minutes of ACTIVE time (i.e., actively working on the recipe, not waiting for rising, baking, etc.) did it \r\n            demand of the cook? Optional.',
          ),
        ),
      ),
      Comment: v.optional(v.pipe(v.string(), v.description('The notes'))),
      MakeAgain: v.optional(v.pipe(v.string(), v.description('"yes" or "no"'))),
      StarRating: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('1, 2, 3, 4, or 5'),
        ),
      ),
      TotalMinutes: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('How long, start to finish, in minutes (integer) did it take? Optional.'),
        ),
      ),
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
    v.object({
      reviewId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      recipeId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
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
    v.object({
      reviewId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      recipeId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      ActiveMinutes: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      Comment: v.optional(v.string()),
      GUID: v.optional(v.string()),
      MakeAgain: v.optional(v.string()),
      ParentID: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      StarRating: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      TotalMinutes: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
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
    v.object({
      recipeId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      reviewId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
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
    v.object({
      recipeId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      pg: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      rpp: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(v.array(BigOvenModelAPIReviewSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRecipeRecipeIdScans = os
  .route({
    method: 'GET',
    path: '/recipe/{recipeId}/scans',
    tags: ['Images'],
    summary: 'Gets a list of RecipeScan images for the recipe. There will be at most 3 per recipe.',
  })
  .input(
    v.object({
      recipeId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.array(BigOvenModelAPIImageSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
