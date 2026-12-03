import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      query: z.string(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(z.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRecipeAutocompleteAll = os
  .route({
    method: 'GET',
    path: '/recipe/autocomplete/all',
    tags: ['Recipe'],
    summary: 'Automatics the complete all recipes.',
  })
  .input(
    z.object({
      query: z.string(),
      limit: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(z.array(BigOvenModelRecipeInfoTinySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRecipeAutocompleteMine = os
  .route({
    method: 'GET',
    path: '/recipe/autocomplete/mine',
    tags: ['Recipe'],
    summary: 'Automatics the complete my recipes.',
  })
  .input(
    z.object({
      query: z.string(),
      limit: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(z.array(BigOvenModelRecipeInfoTinySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRecipeCategories = os
  .route({
    method: 'GET',
    path: '/recipe/categories',
    tags: ['Recipe'],
    summary:
      'Get a list of recipe categories (the ID field can be used for include_cat in search parameters)',
  })
  .output(z.array(BigOvenModelRecipeCategorySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRecipeGetActiveRecipe = os
  .route({
    method: 'GET',
    path: '/recipe/get/active/recipe',
    tags: ['Recipe'],
    summary: 'Returns last active recipe for the user',
  })
  .input(z.object({ userName: z.string() }))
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
    z.object({
      userName: z.string(),
      recipeId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      stepId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(z.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRecipeGetStepNumber = os
  .route({
    method: 'POST',
    path: '/recipe/get/step/number',
    tags: ['Recipe'],
    summary: 'Returns stored step number and number of steps in recipe',
  })
  .input(
    z.object({
      userName: z.string(),
      recipeId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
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
    z.object({
      userName: z.string(),
      recipeId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      stepId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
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
    z.object({
      replyId: z.string(),
      Comment: z
        .string()
        .meta({
          description:
            'The comment. If mentioning any user(s) (optional), include them as @username in the text body. Do not use @ symbol for anything but mentioning @usernames.',
        })
        .exactOptional(),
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
  .input(z.object({ replyId: z.string() }))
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
  .input(z.object({ reviewId: z.string() }))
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
    z.object({
      reviewId: z.string(),
      ActiveMinutes: z
        .int32()
        .meta({
          description:
            'How many minutes of ACTIVE time (i.e., actively working on the recipe, not waiting for rising, baking, etc.) did it \r\n            demand of the cook? Optional.',
        })
        .exactOptional(),
      Comment: z.string().meta({ description: 'The notes' }).exactOptional(),
      MakeAgain: z.string().meta({ description: '"yes" or "no"' }).exactOptional(),
      StarRating: z.int32().meta({ description: '1, 2, 3, 4, or 5' }).exactOptional(),
      TotalMinutes: z
        .int32()
        .meta({
          description: 'How long, start to finish, in minutes (integer) did it take? Optional.',
        })
        .exactOptional(),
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
    z.object({
      reviewId: z.string(),
      pg: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      rpp: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(BigOvenModelAPIReplySchema))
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
    z.object({
      reviewId: z.string(),
      Comment: z
        .string()
        .meta({
          description:
            'The comment. If mentioning any user(s) (optional), include them as @username in the text body. Do not use @ symbol for anything but mentioning @usernames.',
        })
        .exactOptional(),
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
    z.object({
      test: z.stringbool().exactOptional(),
      devicetype: z.string().exactOptional(),
      lat: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      lng: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      prefetch: z.stringbool().exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      prefetch: z.stringbool().exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(SystemObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRecipeIdZap = os
  .route({ method: 'GET', path: '/recipe/{id}/zap', tags: ['Recipe'], summary: 'Zaps the recipe.' })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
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
    z.object({
      recipeId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      feedback: z.string().exactOptional(),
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
    z.object({
      recipeId: z.string(),
      caption: z.string().exactOptional(),
      lat: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      lng: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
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
    z.object({
      recipeId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(z.array(BigOvenModelAPIImageSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRecipeRecipeIdNote = os
  .route({
    method: 'POST',
    path: '/recipe/{recipeId}/note',
    tags: ['Note'],
    summary: 'HTTP POST a new note into the system.',
  })
  .input(
    z.object({
      recipeId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      CreationDate: z.iso
        .datetime({ offset: true })
        .meta({ description: 'Gets or sets the creation date.' })
        .exactOptional(),
      Date: z.iso
        .datetime({ offset: true })
        .meta({ description: 'Gets or sets the date.' })
        .exactOptional(),
      DateDT: z.string().meta({ description: 'Gets or sets the date dt.' }).exactOptional(),
      GUID: z.string().meta({ description: 'Gets or sets the unique identifier.' }).exactOptional(),
      ID: z.int32().meta({ description: 'Gets or sets the identifier.' }).exactOptional(),
      Notes: z.string().meta({ description: 'Gets or sets the notes.' }).exactOptional(),
      People: z.string().meta({ description: 'Gets or sets the people.' }).exactOptional(),
      RecipeID: z
        .int32()
        .meta({ description: 'Gets or sets the recipe identifier.' })
        .exactOptional(),
      UserID: z.int32().meta({ description: 'Gets or sets the user identifier.' }).exactOptional(),
      Variations: z.string().meta({ description: 'Gets or sets the variations.' }).exactOptional(),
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
    z.object({
      recipeId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      noteId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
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
    z.object({
      recipeId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      noteId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      CreationDate: z.iso
        .datetime({ offset: true })
        .meta({ description: 'Gets or sets the creation date.' })
        .exactOptional(),
      Date: z.iso
        .datetime({ offset: true })
        .meta({ description: 'Gets or sets the date.' })
        .exactOptional(),
      DateDT: z.string().meta({ description: 'Gets or sets the date dt.' }).exactOptional(),
      GUID: z.string().meta({ description: 'Gets or sets the unique identifier.' }).exactOptional(),
      ID: z.int32().meta({ description: 'Gets or sets the identifier.' }).exactOptional(),
      Notes: z.string().meta({ description: 'Gets or sets the notes.' }).exactOptional(),
      People: z.string().meta({ description: 'Gets or sets the people.' }).exactOptional(),
      RecipeID: z
        .int32()
        .meta({ description: 'Gets or sets the recipe identifier.' })
        .exactOptional(),
      UserID: z.int32().meta({ description: 'Gets or sets the user identifier.' }).exactOptional(),
      Variations: z.string().meta({ description: 'Gets or sets the variations.' }).exactOptional(),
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
    z.object({
      recipeId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      noteId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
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
    z.object({
      recipeId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      pg: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      rpp: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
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
    z.object({
      recipeId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      pg: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      rpp: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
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
    z.object({
      recipeId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      pg: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      rpp: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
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
    z.object({
      recipeId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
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
    z.object({
      recipeId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      ActiveMinutes: z
        .int32()
        .meta({
          description:
            'How many minutes of ACTIVE time (i.e., actively working on the recipe, not waiting for rising, baking, etc.) did it \r\n            demand of the cook? Optional.',
        })
        .exactOptional(),
      Comment: z.string().meta({ description: 'The notes' }).exactOptional(),
      MakeAgain: z.string().meta({ description: '"yes" or "no"' }).exactOptional(),
      StarRating: z.int32().meta({ description: '1, 2, 3, 4, or 5' }).exactOptional(),
      TotalMinutes: z
        .int32()
        .meta({
          description: 'How long, start to finish, in minutes (integer) did it take? Optional.',
        })
        .exactOptional(),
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
    z.object({
      reviewId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      recipeId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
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
    z.object({
      reviewId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      recipeId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      ActiveMinutes: z.int32().exactOptional(),
      Comment: z.string().exactOptional(),
      GUID: z.string().exactOptional(),
      MakeAgain: z.string().exactOptional(),
      ParentID: z.int32().exactOptional(),
      StarRating: z.int32().exactOptional(),
      TotalMinutes: z.int32().exactOptional(),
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
    z.object({
      recipeId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      reviewId: z.coerce.bigint().pipe(z.int64()),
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
    z.object({
      recipeId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      pg: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      rpp: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(BigOvenModelAPIReviewSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRecipeRecipeIdScans = os
  .route({
    method: 'GET',
    path: '/recipe/{recipeId}/scans',
    tags: ['Images'],
    summary: 'Gets a list of RecipeScan images for the recipe. There will be at most 3 per recipe.',
  })
  .input(
    z.object({
      recipeId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(z.array(BigOvenModelAPIImageSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
