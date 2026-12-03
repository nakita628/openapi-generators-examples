import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  API2ControllersWebAPIGroceryListControllerDepartmentModelSchema,
  API2ControllersWebAPIGroceryListControllerPostGroceryListAddLineRequestSchema,
  API2ControllersWebAPIGroceryListControllerPostGroceryListRecipeRequestSchema,
  API2ControllersWebAPIGroceryListControllerPostGroceryListSyncRequestSchema,
  API2ControllersWebAPIGroceryListControllerPostToGroceryListRecipeRequestSchema,
  API2ControllersWebAPIImagesControllerRecipePhotosResponseSchema,
  API2ControllersWebAPIMeControllerPreferenceOptionsSchema,
  API2GroceryListDepartmentResultSchema,
  API2ModelsBigOvenUserSchema,
  API2ModelsPersonalSchema,
  API2ModelsPreferenceSchema,
  API2ModelsProfileSchema,
  API2ModelsRecipesRecipeResponseSchema,
  API2ResultSchema,
  BigOvenModelAPI2CollectionInfoSchema,
  BigOvenModelAPI2GroceryListSchema,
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
  BigOvenModelRecipeInfoDateTuple2Schema,
  BigOvenModelRecipeInfoReviewTuple2Schema,
  BigOvenModelRecipeInfoTinySchema,
  BigOvenModelShoppingListLineSchema,
  BigOvenResultSchema,
  SystemObjectSchema,
} from './components'

export const contract = {
  getCollectionId: oc
    .route({
      method: 'GET',
      path: '/collection/{id}',
      tags: ['Collection'],
      summary: 'Gets a recipe collection. A recipe collection is a curated set of recipes.',
    })
    .input(
      type({
        id: type('string')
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
        'pg?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'test?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sessionForLogging?': type('string'),
      }),
    )
    .output(BigOvenModelAPI2RecipeSearchResultSchema),
  getCollectionIdMeta: oc
    .route({
      method: 'GET',
      path: '/collection/{id}/meta',
      tags: ['Collection'],
      summary:
        'Gets a recipe collection metadata. A recipe collection is a curated set of recipes.',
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
    .output(BigOvenModelAPI2CollectionInfoSchema),
  getCollections: oc
    .route({
      method: 'GET',
      path: '/collections',
      tags: ['Collection'],
      summary:
        'Get the list of current, seasonal recipe collections. From here, you can use the /collection/{id} endpoint to retrieve the recipes in those collections.',
    })
    .input(type({ 'test?': type('string') }))
    .output(type(BigOvenModelAPI2CollectionInfoSchema).array()),
  getGrocerylist: oc
    .route({
      method: 'GET',
      path: '/grocerylist',
      tags: ['GroceryList'],
      summary: "Get the user's grocery list.  User is determined by Basic Authentication.",
    })
    .output(BigOvenModelAPI2GroceryListSchema),
  deleteGrocerylist: oc
    .route({
      method: 'DELETE',
      path: '/grocerylist',
      tags: ['GroceryList'],
      summary:
        'Delete all the items on a grocery list; faster operation than a sync with deleted items.',
    })
    .output(SystemObjectSchema),
  postGrocerylistClearcheckedlines: oc
    .route({
      method: 'POST',
      path: '/grocerylist/clearcheckedlines',
      tags: ['GroceryList'],
      summary: 'Clears the checked lines.',
    })
    .output(BigOvenModelAPI2GroceryListSchema),
  postGrocerylistDepartment: oc
    .route({
      method: 'POST',
      path: '/grocerylist/department',
      tags: ['GroceryList'],
      summary: 'Departmentalize a list of strings -- used for ad-hoc grocery list item addition',
    })
    .input(API2ControllersWebAPIGroceryListControllerDepartmentModelSchema)
    .output(type(API2GroceryListDepartmentResultSchema).array()),
  postGrocerylistItem: oc
    .route({
      method: 'POST',
      path: '/grocerylist/item',
      tags: ['GroceryList'],
      summary: 'Add a single line item to the grocery list',
    })
    .input(API2ControllersWebAPIGroceryListControllerPostToGroceryListRecipeRequestSchema)
    .output(BigOvenModelShoppingListLineSchema),
  putGrocerylistItemGuid: oc
    .route({
      method: 'PUT',
      path: '/grocerylist/item/{guid}',
      tags: ['GroceryList'],
      summary: 'Update a grocery item by GUID',
    })
    .input(
      type({
        guid: type('string'),
        'department?': type('string').describe('Gets or sets the department.'),
        'ischecked?': type('boolean').describe('Gets or sets the ischecked.'),
        'name?': type('string').describe('Gets or sets the name.'),
        'notes?': type('string').describe('Gets or sets the notes.'),
        'quantity?': type('string').describe('Gets or sets the quantity.'),
        'unit?': type('string').describe('Gets or sets the unit.'),
      }),
    )
    .output(SystemObjectSchema),
  deleteGrocerylistItemGuid: oc
    .route({
      method: 'DELETE',
      path: '/grocerylist/item/{guid}',
      tags: ['GroceryList'],
      summary: '/grocerylist/item/{guid}  DELETE will delete this item assuming you own it.',
    })
    .input(type({ guid: type('string') }))
    .output(SystemObjectSchema),
  postGrocerylistLine: oc
    .route({
      method: 'POST',
      path: '/grocerylist/line',
      tags: ['GroceryList'],
      summary: 'Add a single line item to the grocery list',
    })
    .input(API2ControllersWebAPIGroceryListControllerPostGroceryListAddLineRequestSchema)
    .output(BigOvenModelShoppingListLineSchema),
  postGrocerylistRecipe: oc
    .route({
      method: 'POST',
      path: '/grocerylist/recipe',
      tags: ['GroceryList'],
      summary:
        'Add a Recipe to the grocery list.  In the request data, pass in recipeId, scale (scale=1.0 says to keep the recipe the same size as originally posted), markAsPending (true/false) to indicate that\r\n            the lines in the recipe should be marked in a "pending" (unconfirmed by user) state.',
    })
    .input(API2ControllersWebAPIGroceryListControllerPostGroceryListRecipeRequestSchema)
    .output(SystemObjectSchema),
  postGrocerylistSync: oc
    .route({
      method: 'POST',
      path: '/grocerylist/sync',
      tags: ['GroceryList'],
      summary: 'Synchronize the grocery list.  Call this with a POST to /grocerylist/sync',
    })
    .input(API2ControllersWebAPIGroceryListControllerPostGroceryListSyncRequestSchema)
    .output(SystemObjectSchema),
  postImageAvatar: oc
    .route({
      method: 'POST',
      path: '/image/avatar',
      tags: ['Images'],
      summary:
        'POST: /image/avatar\r\n             \r\n            Testing with Postman (validated 11/20/2015):\r\n            1) Remove the Content-Type header; add authentication information\r\n            2) On the request, click Body and choose "form-data", then add a line item with "key" column set to "file" and on the right,\r\n            change the type of the input from Text to File.  Browse and choose a JPG.',
      successDescription: 'Success',
    })
    .output(SystemObjectSchema),
  getMe: oc
    .route({ method: 'GET', path: '/me', tags: ['Me'], summary: 'Indexes this instance.' })
    .output(API2ModelsBigOvenUserSchema),
  putMe: oc
    .route({ method: 'PUT', path: '/me', tags: ['Me'], summary: 'Puts me.' })
    .input(API2ModelsBigOvenUserSchema)
    .output(API2ModelsBigOvenUserSchema),
  putMePersonal: oc
    .route({ method: 'PUT', path: '/me/personal', tags: ['Me'], summary: 'Puts me personal.' })
    .input(API2ModelsPersonalSchema)
    .output(API2ModelsBigOvenUserSchema),
  putMePreferences: oc
    .route({
      method: 'PUT',
      path: '/me/preferences',
      tags: ['Me'],
      summary: 'Puts me preferences.',
    })
    .input(API2ModelsPreferenceSchema)
    .output(API2ModelsBigOvenUserSchema),
  getMePreferencesOptions: oc
    .route({
      method: 'GET',
      path: '/me/preferences/options',
      tags: ['Me'],
      summary: 'Gets the options.',
    })
    .output(API2ControllersWebAPIMeControllerPreferenceOptionsSchema),
  putMeProfile: oc
    .route({ method: 'PUT', path: '/me/profile', tags: ['Me'], summary: 'Puts me.' })
    .input(API2ModelsProfileSchema)
    .output(API2ModelsBigOvenUserSchema),
  getMeSkinny: oc
    .route({ method: 'GET', path: '/me/skinny', tags: ['Me'], summary: 'Skinnies this instance.' })
    .output(API2ModelsBigOvenUserSchema),
  postRecipe: oc
    .route({ method: 'POST', path: '/recipe', tags: ['Recipe'], summary: 'Add a new recipe' })
    .input(BigOvenModelAPIRecipeSchema)
    .output(BigOvenModelAPIRecipeSchema),
  putRecipe: oc
    .route({ method: 'PUT', path: '/recipe', tags: ['Recipe'], summary: 'Update a recipe' })
    .input(BigOvenModelAPIRecipeSchema)
    .output(BigOvenModelAPIRecipeSchema),
  getRecipeAutocomplete: oc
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
    .output(type('string[]')),
  getRecipeAutocompleteAll: oc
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
    .output(type(BigOvenModelRecipeInfoTinySchema).array()),
  getRecipeAutocompleteMine: oc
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
    .output(type(BigOvenModelRecipeInfoTinySchema).array()),
  getRecipeCategories: oc
    .route({
      method: 'GET',
      path: '/recipe/categories',
      tags: ['Recipe'],
      summary:
        'Get a list of recipe categories (the ID field can be used for include_cat in search parameters)',
    })
    .output(type(BigOvenModelRecipeCategorySchema).array()),
  getRecipeGetActiveRecipe: oc
    .route({
      method: 'GET',
      path: '/recipe/get/active/recipe',
      tags: ['Recipe'],
      summary: 'Returns last active recipe for the user',
    })
    .input(type({ userName: type('string') }))
    .output(BigOvenResultSchema),
  postRecipeGetSavedStep: oc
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
    .output(type('string')),
  postRecipeGetStepNumber: oc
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
    .output(API2ResultSchema),
  getRecipePhotosPending: oc
    .route({
      method: 'GET',
      path: '/recipe/photos/pending',
      tags: ['Images'],
      summary: 'Gets the pending by user.',
    })
    .output(API2ControllersWebAPIImagesControllerRecipePhotosResponseSchema),
  postRecipePostStep: oc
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
    .output(BigOvenResultSchema),
  putRecipeReviewRepliesReplyId: oc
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
    .output(BigOvenModelAPIReplySchema),
  deleteRecipeReviewRepliesReplyId: oc
    .route({
      method: 'DELETE',
      path: '/recipe/review/replies/{replyId}',
      tags: ['Review'],
      summary:
        'DELETE a reply to a given review. Authenticated user must be the one who originally posted the reply.',
    })
    .input(type({ replyId: type('string') }))
    .output(SystemObjectSchema),
  getRecipeReviewReviewId: oc
    .route({
      method: 'GET',
      path: '/recipe/review/{reviewId}',
      tags: ['Review'],
      summary:
        'Get a given review by string-style ID. This will return a payload with FeaturedReply, ReplyCount.\r\n            Recommended display is to list top-level reviews with one featured reply underneath. \r\n            Currently, the FeaturedReply is the most recent one for that rating.',
    })
    .input(type({ reviewId: type('string') }))
    .output(BigOvenModelAPIReviewSchema),
  putRecipeReviewReviewId: oc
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
        'StarRating?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('1, 2, 3, 4, or 5'),
        'TotalMinutes?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('How long, start to finish, in minutes (integer) did it take? Optional.'),
      }),
    )
    .output(BigOvenModelAPIReviewSchema),
  getRecipeReviewReviewIdReplies: oc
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
    .output(type(BigOvenModelAPIReplySchema).array()),
  postRecipeReviewReviewIdReplies: oc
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
    .output(BigOvenModelAPIReplySchema),
  postRecipeScan: oc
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
    ),
  getRecipeStepsId: oc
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
    .output(BigOvenModelAPI2RecipeSchema),
  getRecipeId: oc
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
    .output(BigOvenModelAPI2RecipeSchema),
  deleteRecipeId: oc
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
    .output(SystemObjectSchema),
  getRecipeIdZap: oc
    .route({
      method: 'GET',
      path: '/recipe/{id}/zap',
      tags: ['Recipe'],
      summary: 'Zaps the recipe.',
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
    .output(SystemObjectSchema),
  postRecipeRecipeIdFeedback: oc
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
    .output(SystemObjectSchema),
  postRecipeRecipeIdImage: oc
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
    .output(SystemObjectSchema),
  getRecipeRecipeIdImages: oc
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
    .output(type(BigOvenModelAPIImageSchema).array()),
  postRecipeRecipeIdNote: oc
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
    .output(BigOvenModelAPI2RecipeNoteSchema),
  getRecipeRecipeIdNoteNoteId: oc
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
    .output(BigOvenModelAPIRecipeNoteSchema),
  putRecipeRecipeIdNoteNoteId: oc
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
    .output(BigOvenModelAPIRecipeNoteSchema),
  deleteRecipeRecipeIdNoteNoteId: oc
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
    .output(SystemObjectSchema),
  getRecipeRecipeIdNotes: oc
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
    .output(BigOvenModelAPIRecipeNoteListSchema),
  getRecipeRecipeIdPhotos: oc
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
    .output(API2ControllersWebAPIImagesControllerRecipePhotosResponseSchema),
  getRecipeRecipeIdRelated: oc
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
    .output(BigOvenModelAPI2RecipeSearchResultSchema),
  getRecipeRecipeIdReview: oc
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
    .output(BigOvenModelAPIReviewSchema),
  postRecipeRecipeIdReview: oc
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
        'StarRating?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('1, 2, 3, 4, or 5'),
        'TotalMinutes?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('How long, start to finish, in minutes (integer) did it take? Optional.'),
      }),
    )
    .output(SystemObjectSchema),
  getRecipeRecipeIdReviewReviewId: oc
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
    .output(BigOvenModelAPIReviewSchema),
  putRecipeRecipeIdReviewReviewId: oc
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
    .output(BigOvenModelAPIReviewSchema),
  deleteRecipeRecipeIdReviewReviewId: oc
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
    .output(SystemObjectSchema),
  getRecipeRecipeIdReviews: oc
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
    .output(type(BigOvenModelAPIReviewSchema).array()),
  getRecipeRecipeIdScans: oc
    .route({
      method: 'GET',
      path: '/recipe/{recipeId}/scans',
      tags: ['Images'],
      summary:
        'Gets a list of RecipeScan images for the recipe. There will be at most 3 per recipe.',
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
    .output(type(BigOvenModelAPIImageSchema).array()),
  getRecipes: oc
    .route({
      method: 'GET',
      path: '/recipes',
      tags: ['Recipe'],
      summary:
        'Search for recipes. There are many parameters that you can apply. Starting with the most common, use title_kw to search within a title.\r\n            Use any_kw to search across the entire recipe.\r\n            If you\'d like to limit by course, set the parameter "include_primarycat" to one of (appetizers,bread,breakfast,dessert,drinks,maindish,salad,sidedish,soup,marinades,other).\r\n            If you\'d like to exclude a category, set exclude_cat to one or more (comma-separated) list of those categories to exclude.\r\n            If you\'d like to include a category, set include_cat to one or more (comma-separated) of those categories to include.\r\n            To explicitly include an ingredient in your search, set the parameter "include_ing" to a CSV of up to three ingredients, e.g.:include_ing=mustard,chicken,beef%20tips\r\n            To explicitly exclude an ingredient in your search, set the parameter "exclude_ing" to a CSV of up to three ingredients.\r\n            All searches must contain the paging parameters pg and rpp, which are integers, and represent the page number (1-based) and results per page (rpp).\r\n            So, to get the third page of a result set paged with 25 recipes per page, you\'d pass pg=3&amp;rpp=25\r\n            If you\'d like to target searches to just a single target user\'s recipes, set userId=the target userId (number).\r\n            Or, you can set username=theirusername\r\n            vtn;vgn;chs;glf;ntf;dyf;sff;slf;tnf;wmf;rmf;cps\r\n            cuisine\r\n            photos\r\n            filter=added,try,favorites,myrecipes\\r\\n\\r\\n\r\n            folder=FolderNameCaseSensitive\r\n            coll=ID of Collection',
    })
    .input(
      type({
        'any_kw?': type('string'),
        'folder?': type('string'),
        'coll?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'filter?': type('string'),
        'title_kw?': type('string'),
        'userId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'username?': type('string'),
        'token?': type('string'),
        'photos?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'boostmine?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_cat?': type('string'),
        'exclude_cat?': type('string'),
        'include_primarycat?': type('string'),
        'exclude_primarycat?': type('string'),
        'include_ing?': type('string'),
        'exclude_ing?': type('string'),
        'cuisine?': type('string'),
        'db?': type('string'),
        'userset?': type('string'),
        'servingsMin?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'totalMins?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'maxIngredients?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'minIngredients?': type('string')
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
        'pg?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'vtn?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'vgn?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'chs?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'glf?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'ntf?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'dyf?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'sff?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'slf?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'tnf?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'wmf?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'rmf?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'cps?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'champion?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'synonyms?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(BigOvenModelAPI2RecipeSearchResultSchema),
  getRecipesRandom: oc
    .route({
      method: 'GET',
      path: '/recipes/random',
      tags: ['Recipe'],
      summary: 'Get a random, home-page-quality Recipe.',
    })
    .output(BigOvenModelAPIRecipeSchema),
  getRecipesRaves: oc
    .route({
      method: 'GET',
      path: '/recipes/raves',
      tags: ['Recipe'],
      summary: 'Get the recipe/comment tuples for those recipes with 4 or 5 star ratings',
    })
    .input(
      type({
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
    .output(type(BigOvenModelRecipeInfoReviewTuple2Schema).array()),
  getRecipesRecentviews: oc
    .route({
      method: 'GET',
      path: '/recipes/recentviews',
      tags: ['Recipe'],
      summary: 'Get a list of recipes that the authenticated user has most recently viewed',
    })
    .input(
      type({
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
    .output(type(BigOvenModelRecipeInfoDateTuple2Schema).array()),
  getRecipesTop25random: oc
    .route({
      method: 'GET',
      path: '/recipes/top25random',
      tags: ['Recipe'],
      summary:
        'Search for recipes. There are many parameters that you can apply. Starting with the most common, use title_kw to search within a title.\r\n            Use any_kw to search across the entire recipe.\r\n            If you\'d like to limit by course, set the parameter "include_primarycat" to one of (appetizers,bread,breakfast,dessert,drinks,maindish,salad,sidedish,soup,marinades,other).\r\n            If you\'d like to exclude a category, set exclude_cat to one or more (comma-separated) list of those categories to exclude.\r\n            If you\'d like to include a category, set include_cat to one or more (comma-separated) of those categories to include.\r\n            To explicitly include an ingredient in your search, set the parameter "include_ing" to a CSV of up to three ingredients, e.g.:include_ing=mustard,chicken,beef%20tips\r\n            To explicitly exclude an ingredient in your search, set the parameter "exclude_ing" to a CSV of up to three ingredients.\r\n            All searches must contain the paging parameters pg and rpp, which are integers, and represent the page number (1-based) and results per page (rpp).\r\n            So, to get the third page of a result set paged with 25 recipes per page, you\'d pass pg=3&amp;rpp=25\r\n            If you\'d like to target searches to just a single target user\'s recipes, set userId=the target userId (number).\r\n            Or, you can set username=theirusername\r\n            vtn;vgn;chs;glf;ntf;dyf;sff;slf;tnf;wmf;rmf;cps\r\n            cuisine\r\n            photos\r\n            filter=added,try,favorites,myrecipes\\r\\n\\r\\n\r\n            folder=FolderNameCaseSensitive\r\n            coll=ID of Collection',
    })
    .input(
      type({
        'any_kw?': type('string'),
        'folder?': type('string'),
        'coll?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'filter?': type('string'),
        'title_kw?': type('string'),
        'userId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'username?': type('string'),
        'token?': type('string'),
        'photos?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'boostmine?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_cat?': type('string'),
        'exclude_cat?': type('string'),
        'include_primarycat?': type('string'),
        'exclude_primarycat?': type('string'),
        'include_ing?': type('string'),
        'exclude_ing?': type('string'),
        'cuisine?': type('string'),
        'db?': type('string'),
        'userset?': type('string'),
        'servingsMin?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'totalMins?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'maxIngredients?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'minIngredients?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'vtn?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'vgn?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'chs?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'glf?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'ntf?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'dyf?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'sff?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'slf?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'tnf?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'wmf?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'rmf?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'cps?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'champion?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'synonyms?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(BigOvenModelAPI2RecipeSearchResultSchema),
  getRecipesId: oc
    .route({
      method: 'GET',
      path: '/recipes/{id}',
      tags: ['Recipe'],
      summary: 'Same as GET recipe but also includes the recipe videos (if any)',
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
    .output(API2ModelsRecipesRecipeResponseSchema),
}
