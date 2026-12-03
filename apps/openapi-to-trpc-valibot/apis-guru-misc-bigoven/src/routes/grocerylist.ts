import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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

const t = initTRPC.create()

export const grocerylistRouter = t.router({
  getGrocerylist: t.procedure.output(BigOvenModelAPI2GroceryListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteGrocerylist: t.procedure.output(SystemObjectSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postGrocerylistClearcheckedlines: t.procedure
    .output(BigOvenModelAPI2GroceryListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGrocerylistDepartment: t.procedure
    .input(API2ControllersWebAPIGroceryListControllerDepartmentModelSchema)
    .output(v.array(API2GroceryListDepartmentResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGrocerylistItem: t.procedure
    .input(API2ControllersWebAPIGroceryListControllerPostToGroceryListRecipeRequestSchema)
    .output(BigOvenModelShoppingListLineSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGrocerylistItemGuid: t.procedure
    .input(
      v.object({
        guid: v.string(),
        department: v.optional(v.pipe(v.string(), v.description('Gets or sets the department.'))),
        ischecked: v.optional(v.pipe(v.boolean(), v.description('Gets or sets the ischecked.'))),
        name: v.optional(v.pipe(v.string(), v.description('Gets or sets the name.'))),
        notes: v.optional(v.pipe(v.string(), v.description('Gets or sets the notes.'))),
        quantity: v.optional(v.pipe(v.string(), v.description('Gets or sets the quantity.'))),
        unit: v.optional(v.pipe(v.string(), v.description('Gets or sets the unit.'))),
      }),
    )
    .output(SystemObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGrocerylistItemGuid: t.procedure
    .input(v.object({ guid: v.string() }))
    .output(SystemObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGrocerylistLine: t.procedure
    .input(API2ControllersWebAPIGroceryListControllerPostGroceryListAddLineRequestSchema)
    .output(BigOvenModelShoppingListLineSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGrocerylistRecipe: t.procedure
    .input(API2ControllersWebAPIGroceryListControllerPostGroceryListRecipeRequestSchema)
    .output(SystemObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGrocerylistSync: t.procedure
    .input(API2ControllersWebAPIGroceryListControllerPostGroceryListSyncRequestSchema)
    .output(SystemObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
