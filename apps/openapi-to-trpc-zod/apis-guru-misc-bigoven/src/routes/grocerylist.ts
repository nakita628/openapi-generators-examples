import { initTRPC, TRPCError } from '@trpc/server'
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
    .output(z.array(API2GroceryListDepartmentResultSchema))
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
      z.object({
        guid: z.string(),
        department: z
          .string()
          .meta({ description: 'Gets or sets the department.' })
          .exactOptional(),
        ischecked: z.boolean().meta({ description: 'Gets or sets the ischecked.' }).exactOptional(),
        name: z.string().meta({ description: 'Gets or sets the name.' }).exactOptional(),
        notes: z.string().meta({ description: 'Gets or sets the notes.' }).exactOptional(),
        quantity: z.string().meta({ description: 'Gets or sets the quantity.' }).exactOptional(),
        unit: z.string().meta({ description: 'Gets or sets the unit.' }).exactOptional(),
      }),
    )
    .output(SystemObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGrocerylistItemGuid: t.procedure
    .input(z.object({ guid: z.string() }))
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
