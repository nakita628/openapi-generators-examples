import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DoughSchema,
  IngredientSchema,
  PizzaRecommendationSchema,
  PizzaSchema,
  RatingSchema,
  RestrictionsSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  postApiPizza: t.procedure
    .input(RestrictionsSchema)
    .output(PizzaRecommendationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPizzaId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(PizzaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiIngredientsType: t.procedure
    .input(z.object({ type: z.enum(['olive_oil', 'tomato', 'mozzarella', 'topping']) }))
    .output(z.object({ ingredients: z.array(IngredientSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDoughs: t.procedure
    .output(z.object({ doughs: z.array(DoughSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTools: t.procedure
    .output(z.object({ tools: z.array(z.string()).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRatings: t.procedure
    .output(z.object({ ratings: z.array(RatingSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRatings: t.procedure
    .input(RatingSchema)
    .output(RatingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiRatings: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiRatingsId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(RatingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiRatingsId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiRatingsId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiRatingsId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUsers: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUsersTokenLogin: t.procedure
    .input(
      z.object({
        set_cookie: z.boolean().exactOptional(),
        username: z.string(),
        password: z.string(),
        csrf: z.string().exactOptional(),
      }),
    )
    .output(z.object({ token: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUsersTokenLogout: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiAdminLogin: t.procedure
    .input(z.object({ user: z.string(), password: z.string() }))
    .output(z.object({ token: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCsrfToken: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiQuotes: t.procedure
    .output(z.object({ quotes: z.array(z.string()).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNames: t.procedure
    .output(z.object({ names: z.array(z.string()).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdjectives: t.procedure
    .output(z.object({ adjectives: z.array(z.string()).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiConfig: t.procedure.output(z.record(z.string(), z.string())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiStatusStatus: t.procedure
    .input(z.object({ status: z.int().min(100).max(599) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBytesN: t.procedure.input(z.object({ n: z.int().min(0) })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiDelayDelay: t.procedure.input(z.object({ delay: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiGet: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiDelete: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiPost: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiPut: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiPatch: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiCookies: t.procedure
    .output(z.object({ cookies: z.record(z.string(), z.string()).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCookies: t.procedure
    .input(z.object({ cookieName: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiHeaders: t.procedure
    .output(z.object({ headers: z.record(z.string(), z.string()).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBasicAuthUsernamePassword: t.procedure
    .input(z.object({ username: z.string(), password: z.string() }))
    .output(
      z.object({
        user: z.string().exactOptional(),
        password: z.string().exactOptional(),
        authenticated: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiJson: t.procedure
    .input(z.object({ param: z.string().exactOptional() }))
    .output(z.record(z.string(), z.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiXml: t.procedure.input(z.object({ param: z.string().exactOptional() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
