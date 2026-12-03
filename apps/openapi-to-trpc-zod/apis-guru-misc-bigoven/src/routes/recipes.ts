import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  API2ModelsRecipesRecipeResponseSchema,
  BigOvenModelAPI2RecipeSearchResultSchema,
  BigOvenModelAPIRecipeSchema,
  BigOvenModelRecipeInfoDateTuple2Schema,
  BigOvenModelRecipeInfoReviewTuple2Schema,
} from '../components'

const t = initTRPC.create()

export const recipesRouter = t.router({
  getRecipes: t.procedure
    .input(
      z.object({
        any_kw: z.string().exactOptional(),
        folder: z.string().exactOptional(),
        coll: z.int32().exactOptional(),
        filter: z.string().exactOptional(),
        title_kw: z.string().exactOptional(),
        userId: z.int32().exactOptional(),
        username: z.string().exactOptional(),
        token: z.string().exactOptional(),
        photos: z.boolean().exactOptional(),
        boostmine: z.boolean().exactOptional(),
        include_cat: z.string().exactOptional(),
        exclude_cat: z.string().exactOptional(),
        include_primarycat: z.string().exactOptional(),
        exclude_primarycat: z.string().exactOptional(),
        include_ing: z.string().exactOptional(),
        exclude_ing: z.string().exactOptional(),
        cuisine: z.string().exactOptional(),
        db: z.string().exactOptional(),
        userset: z.string().exactOptional(),
        servingsMin: z.number().exactOptional(),
        totalMins: z.int32().exactOptional(),
        maxIngredients: z.int32().exactOptional(),
        minIngredients: z.int32().exactOptional(),
        rpp: z.int32().exactOptional(),
        pg: z.int32().exactOptional(),
        vtn: z.int32().exactOptional(),
        vgn: z.int32().exactOptional(),
        chs: z.int32().exactOptional(),
        glf: z.int32().exactOptional(),
        ntf: z.int32().exactOptional(),
        dyf: z.int32().exactOptional(),
        sff: z.int32().exactOptional(),
        slf: z.int32().exactOptional(),
        tnf: z.int32().exactOptional(),
        wmf: z.int32().exactOptional(),
        rmf: z.int32().exactOptional(),
        cps: z.int32().exactOptional(),
        champion: z.int32().exactOptional(),
        synonyms: z.boolean().exactOptional(),
      }),
    )
    .output(BigOvenModelAPI2RecipeSearchResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesRandom: t.procedure.output(BigOvenModelAPIRecipeSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRecipesRaves: t.procedure
    .input(z.object({ pg: z.int32().exactOptional(), rpp: z.int32().exactOptional() }))
    .output(z.array(BigOvenModelRecipeInfoReviewTuple2Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesRecentviews: t.procedure
    .input(z.object({ pg: z.int32().exactOptional(), rpp: z.int32().exactOptional() }))
    .output(z.array(BigOvenModelRecipeInfoDateTuple2Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesTop25random: t.procedure
    .input(
      z.object({
        any_kw: z.string().exactOptional(),
        folder: z.string().exactOptional(),
        coll: z.int32().exactOptional(),
        filter: z.string().exactOptional(),
        title_kw: z.string().exactOptional(),
        userId: z.int32().exactOptional(),
        username: z.string().exactOptional(),
        token: z.string().exactOptional(),
        photos: z.boolean().exactOptional(),
        boostmine: z.boolean().exactOptional(),
        include_cat: z.string().exactOptional(),
        exclude_cat: z.string().exactOptional(),
        include_primarycat: z.string().exactOptional(),
        exclude_primarycat: z.string().exactOptional(),
        include_ing: z.string().exactOptional(),
        exclude_ing: z.string().exactOptional(),
        cuisine: z.string().exactOptional(),
        db: z.string().exactOptional(),
        userset: z.string().exactOptional(),
        servingsMin: z.number().exactOptional(),
        totalMins: z.int32().exactOptional(),
        maxIngredients: z.int32().exactOptional(),
        minIngredients: z.int32().exactOptional(),
        vtn: z.int32().exactOptional(),
        vgn: z.int32().exactOptional(),
        chs: z.int32().exactOptional(),
        glf: z.int32().exactOptional(),
        ntf: z.int32().exactOptional(),
        dyf: z.int32().exactOptional(),
        sff: z.int32().exactOptional(),
        slf: z.int32().exactOptional(),
        tnf: z.int32().exactOptional(),
        wmf: z.int32().exactOptional(),
        rmf: z.int32().exactOptional(),
        cps: z.int32().exactOptional(),
        champion: z.int32().exactOptional(),
        synonyms: z.boolean().exactOptional(),
      }),
    )
    .output(BigOvenModelAPI2RecipeSearchResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesId: t.procedure
    .input(z.object({ id: z.int32(), prefetch: z.boolean().exactOptional() }))
    .output(API2ModelsRecipesRecipeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
