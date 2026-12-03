import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const recipeRouter = t.router({
  putRecipe: t.procedure
    .input(BigOvenModelAPIRecipeSchema)
    .output(BigOvenModelAPIRecipeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRecipe: t.procedure
    .input(BigOvenModelAPIRecipeSchema)
    .output(BigOvenModelAPIRecipeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipeAutocomplete: t.procedure
    .input(z.object({ query: z.string(), limit: z.int32().exactOptional() }))
    .output(z.array(z.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipeAutocompleteAll: t.procedure
    .input(z.object({ query: z.string(), limit: z.int32() }))
    .output(z.array(BigOvenModelRecipeInfoTinySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipeAutocompleteMine: t.procedure
    .input(z.object({ query: z.string(), limit: z.int32() }))
    .output(z.array(BigOvenModelRecipeInfoTinySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipeCategories: t.procedure.output(z.array(BigOvenModelRecipeCategorySchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRecipeGetActiveRecipe: t.procedure
    .input(z.object({ userName: z.string() }))
    .output(BigOvenResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRecipeGetSavedStep: t.procedure
    .input(z.object({ userName: z.string(), recipeId: z.int32(), stepId: z.int32() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRecipeGetStepNumber: t.procedure
    .input(z.object({ userName: z.string(), recipeId: z.int32() }))
    .output(API2ResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipePhotosPending: t.procedure
    .output(API2ControllersWebAPIImagesControllerRecipePhotosResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRecipePostStep: t.procedure
    .input(z.object({ userName: z.string(), recipeId: z.int32(), stepId: z.int32() }))
    .output(BigOvenResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRecipeReviewRepliesReplyId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRecipeReviewRepliesReplyId: t.procedure
    .input(z.object({ replyId: z.string() }))
    .output(SystemObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipeReviewReviewId: t.procedure
    .input(z.object({ reviewId: z.string() }))
    .output(BigOvenModelAPIReviewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRecipeReviewReviewId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipeReviewReviewIdReplies: t.procedure
    .input(
      z.object({
        reviewId: z.string(),
        pg: z.int32().exactOptional(),
        rpp: z.int32().exactOptional(),
      }),
    )
    .output(z.array(BigOvenModelAPIReplySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRecipeReviewReviewIdReplies: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRecipeScan: t.procedure
    .input(
      z.object({
        test: z.boolean().exactOptional(),
        devicetype: z.string().exactOptional(),
        lat: z.number().exactOptional(),
        lng: z.number().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipeStepsId: t.procedure
    .input(z.object({ id: z.int32(), prefetch: z.boolean().exactOptional() }))
    .output(BigOvenModelAPI2RecipeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipeId: t.procedure
    .input(z.object({ id: z.int32(), prefetch: z.boolean().exactOptional() }))
    .output(BigOvenModelAPI2RecipeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRecipeId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(SystemObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipeIdZap: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(SystemObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRecipeRecipeIdFeedback: t.procedure
    .input(z.object({ recipeId: z.int32(), feedback: z.string().exactOptional() }))
    .output(SystemObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRecipeRecipeIdImage: t.procedure
    .input(
      z.object({
        recipeId: z.string(),
        caption: z.string().exactOptional(),
        lat: z.number().exactOptional(),
        lng: z.number().exactOptional(),
      }),
    )
    .output(SystemObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipeRecipeIdImages: t.procedure
    .input(z.object({ recipeId: z.int32() }))
    .output(z.array(BigOvenModelAPIImageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRecipeRecipeIdNote: t.procedure
    .input(
      z.object({
        recipeId: z.int32(),
        CreationDate: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Gets or sets the creation date.' })
          .exactOptional(),
        Date: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Gets or sets the date.' })
          .exactOptional(),
        DateDT: z.string().meta({ description: 'Gets or sets the date dt.' }).exactOptional(),
        GUID: z
          .string()
          .meta({ description: 'Gets or sets the unique identifier.' })
          .exactOptional(),
        ID: z.int32().meta({ description: 'Gets or sets the identifier.' }).exactOptional(),
        Notes: z.string().meta({ description: 'Gets or sets the notes.' }).exactOptional(),
        People: z.string().meta({ description: 'Gets or sets the people.' }).exactOptional(),
        RecipeID: z
          .int32()
          .meta({ description: 'Gets or sets the recipe identifier.' })
          .exactOptional(),
        UserID: z
          .int32()
          .meta({ description: 'Gets or sets the user identifier.' })
          .exactOptional(),
        Variations: z
          .string()
          .meta({ description: 'Gets or sets the variations.' })
          .exactOptional(),
      }),
    )
    .output(BigOvenModelAPI2RecipeNoteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipeRecipeIdNoteNoteId: t.procedure
    .input(z.object({ recipeId: z.int32(), noteId: z.int32() }))
    .output(BigOvenModelAPIRecipeNoteSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRecipeRecipeIdNoteNoteId: t.procedure
    .input(
      z.object({
        recipeId: z.int32(),
        noteId: z.int32(),
        CreationDate: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Gets or sets the creation date.' })
          .exactOptional(),
        Date: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Gets or sets the date.' })
          .exactOptional(),
        DateDT: z.string().meta({ description: 'Gets or sets the date dt.' }).exactOptional(),
        GUID: z
          .string()
          .meta({ description: 'Gets or sets the unique identifier.' })
          .exactOptional(),
        ID: z.int32().meta({ description: 'Gets or sets the identifier.' }).exactOptional(),
        Notes: z.string().meta({ description: 'Gets or sets the notes.' }).exactOptional(),
        People: z.string().meta({ description: 'Gets or sets the people.' }).exactOptional(),
        RecipeID: z
          .int32()
          .meta({ description: 'Gets or sets the recipe identifier.' })
          .exactOptional(),
        UserID: z
          .int32()
          .meta({ description: 'Gets or sets the user identifier.' })
          .exactOptional(),
        Variations: z
          .string()
          .meta({ description: 'Gets or sets the variations.' })
          .exactOptional(),
      }),
    )
    .output(BigOvenModelAPIRecipeNoteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRecipeRecipeIdNoteNoteId: t.procedure
    .input(z.object({ recipeId: z.int32(), noteId: z.int32() }))
    .output(SystemObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipeRecipeIdNotes: t.procedure
    .input(
      z.object({
        recipeId: z.int32(),
        pg: z.int32().exactOptional(),
        rpp: z.int32().exactOptional(),
      }),
    )
    .output(BigOvenModelAPIRecipeNoteListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipeRecipeIdPhotos: t.procedure
    .input(
      z.object({
        recipeId: z.int32(),
        pg: z.int32().exactOptional(),
        rpp: z.int32().exactOptional(),
      }),
    )
    .output(API2ControllersWebAPIImagesControllerRecipePhotosResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipeRecipeIdRelated: t.procedure
    .input(
      z.object({
        recipeId: z.int32(),
        pg: z.int32().exactOptional(),
        rpp: z.int32().exactOptional(),
      }),
    )
    .output(BigOvenModelAPI2RecipeSearchResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipeRecipeIdReview: t.procedure
    .input(z.object({ recipeId: z.int32() }))
    .output(BigOvenModelAPIReviewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRecipeRecipeIdReview: t.procedure
    .input(
      z.object({
        recipeId: z.int32(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipeRecipeIdReviewReviewId: t.procedure
    .input(z.object({ reviewId: z.int32(), recipeId: z.int32() }))
    .output(BigOvenModelAPIReviewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRecipeRecipeIdReviewReviewId: t.procedure
    .input(
      z.object({
        reviewId: z.int32(),
        recipeId: z.int32(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRecipeRecipeIdReviewReviewId: t.procedure
    .input(
      z.object({
        recipeId: z.int32(),
        reviewId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(SystemObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipeRecipeIdReviews: t.procedure
    .input(
      z.object({
        recipeId: z.int32(),
        pg: z.int32().exactOptional(),
        rpp: z.int32().exactOptional(),
      }),
    )
    .output(z.array(BigOvenModelAPIReviewSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipeRecipeIdScans: t.procedure
    .input(z.object({ recipeId: z.int32() }))
    .output(z.array(BigOvenModelAPIImageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
