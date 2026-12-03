import { os } from '@orpc/server'
import * as z from 'zod'
import {
  API2ControllersWebAPIGroceryListControllerDepartmentModelSchema,
  API2ControllersWebAPIGroceryListControllerPostGroceryListAddLineRequestSchema,
  API2ControllersWebAPIGroceryListControllerPostGroceryListRecipeRequestSchema,
  API2ControllersWebAPIGroceryListControllerPostGroceryListSyncRequestSchema,
  API2ControllersWebAPIGroceryListControllerPostToGroceryListRecipeRequestSchema,
  API2GroceryListDepartmentResultSchema,
  BigOvenModelAPI2GroceryListSchema,
  BigOvenModelShoppingListLineSchema,
  SystemObjectSchema,
} from '../components'

export const getGrocerylist = os
  .route({
    method: 'GET',
    path: '/grocerylist',
    tags: ['GroceryList'],
    summary: "Get the user's grocery list.  User is determined by Basic Authentication.",
  })
  .output(BigOvenModelAPI2GroceryListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteGrocerylist = os
  .route({
    method: 'DELETE',
    path: '/grocerylist',
    tags: ['GroceryList'],
    summary:
      'Delete all the items on a grocery list; faster operation than a sync with deleted items.',
  })
  .output(SystemObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGrocerylistClearcheckedlines = os
  .route({
    method: 'POST',
    path: '/grocerylist/clearcheckedlines',
    tags: ['GroceryList'],
    summary: 'Clears the checked lines.',
  })
  .output(BigOvenModelAPI2GroceryListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGrocerylistDepartment = os
  .route({
    method: 'POST',
    path: '/grocerylist/department',
    tags: ['GroceryList'],
    summary: 'Departmentalize a list of strings -- used for ad-hoc grocery list item addition',
  })
  .input(API2ControllersWebAPIGroceryListControllerDepartmentModelSchema)
  .output(z.array(API2GroceryListDepartmentResultSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGrocerylistItem = os
  .route({
    method: 'POST',
    path: '/grocerylist/item',
    tags: ['GroceryList'],
    summary: 'Add a single line item to the grocery list',
  })
  .input(API2ControllersWebAPIGroceryListControllerPostToGroceryListRecipeRequestSchema)
  .output(BigOvenModelShoppingListLineSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putGrocerylistItemGuid = os
  .route({
    method: 'PUT',
    path: '/grocerylist/item/{guid}',
    tags: ['GroceryList'],
    summary: 'Update a grocery item by GUID',
  })
  .input(
    z.object({
      guid: z.string(),
      department: z.string().meta({ description: 'Gets or sets the department.' }).exactOptional(),
      ischecked: z.boolean().meta({ description: 'Gets or sets the ischecked.' }).exactOptional(),
      name: z.string().meta({ description: 'Gets or sets the name.' }).exactOptional(),
      notes: z.string().meta({ description: 'Gets or sets the notes.' }).exactOptional(),
      quantity: z.string().meta({ description: 'Gets or sets the quantity.' }).exactOptional(),
      unit: z.string().meta({ description: 'Gets or sets the unit.' }).exactOptional(),
    }),
  )
  .output(SystemObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteGrocerylistItemGuid = os
  .route({
    method: 'DELETE',
    path: '/grocerylist/item/{guid}',
    tags: ['GroceryList'],
    summary: '/grocerylist/item/{guid}  DELETE will delete this item assuming you own it.',
  })
  .input(z.object({ guid: z.string() }))
  .output(SystemObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGrocerylistLine = os
  .route({
    method: 'POST',
    path: '/grocerylist/line',
    tags: ['GroceryList'],
    summary: 'Add a single line item to the grocery list',
  })
  .input(API2ControllersWebAPIGroceryListControllerPostGroceryListAddLineRequestSchema)
  .output(BigOvenModelShoppingListLineSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGrocerylistRecipe = os
  .route({
    method: 'POST',
    path: '/grocerylist/recipe',
    tags: ['GroceryList'],
    summary:
      'Add a Recipe to the grocery list.  In the request data, pass in recipeId, scale (scale=1.0 says to keep the recipe the same size as originally posted), markAsPending (true/false) to indicate that\r\n            the lines in the recipe should be marked in a "pending" (unconfirmed by user) state.',
  })
  .input(API2ControllersWebAPIGroceryListControllerPostGroceryListRecipeRequestSchema)
  .output(SystemObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGrocerylistSync = os
  .route({
    method: 'POST',
    path: '/grocerylist/sync',
    tags: ['GroceryList'],
    summary: 'Synchronize the grocery list.  Call this with a POST to /grocerylist/sync',
  })
  .input(API2ControllersWebAPIGroceryListControllerPostGroceryListSyncRequestSchema)
  .output(SystemObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
