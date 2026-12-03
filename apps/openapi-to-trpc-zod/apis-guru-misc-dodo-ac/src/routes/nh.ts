import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  NHArtworkSchema,
  NHBugSchema,
  NHClothingSchema,
  NHEventSchema,
  NHFishSchema,
  NHFossilGroupSchema,
  NHFossilGroupWithIndividualFossilsNoMatchedSchema,
  NHFossilGroupWithIndividualFossilsSchema,
  NHFurnitureSchema,
  NHIndividualFossilSchema,
  NHInteriorSchema,
  NHItemSchema,
  NHPhotoSchema,
  NHRecipeSchema,
  NHSeaCreatureSchema,
  NHToolSchema,
} from '../components'

const t = initTRPC.create()

export const nhRouter = t.router({
  getNhArt: t.procedure
    .input(
      z.object({
        hasfake: z.string().exactOptional(),
        excludedetails: z.string().exactOptional(),
        thumbsize: z.int().exactOptional(),
      }),
    )
    .output(z.array(NHArtworkSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNhArtArtwork: t.procedure
    .input(z.object({ artwork: z.string(), thumbsize: z.int().exactOptional() }))
    .output(NHArtworkSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNhBugs: t.procedure
    .input(
      z.object({
        month: z.string().exactOptional(),
        excludedetails: z.string().exactOptional(),
        thumbsize: z.int().exactOptional(),
      }),
    )
    .output(z.array(NHBugSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNhBugsBug: t.procedure
    .input(z.object({ bug: z.string(), thumbsize: z.int().exactOptional() }))
    .output(NHBugSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNhClothing: t.procedure
    .input(
      z.object({
        category: z
          .enum([
            'Tops',
            'Bottoms',
            'Dress-up',
            'Headwear',
            'Accessories',
            'Socks',
            'Shoes',
            'Bags',
            'Umbrellas',
          ])
          .exactOptional(),
        color: z
          .array(
            z.enum([
              'Aqua',
              'Beige',
              'Black',
              'Blue',
              'Brown',
              'Colorful',
              'Gray',
              'Green',
              'Orange',
              'Pink',
              'Purple',
              'Red',
              'White',
              'Yellow',
            ]),
          )
          .exactOptional(),
        style: z
          .array(z.enum(['Active', 'Cool', 'Cute', 'Elegant', 'Gorgeous', 'Simple']))
          .exactOptional(),
        labeltheme: z
          .enum([
            'Comfy',
            'Everyday',
            'Fairy tale',
            'Formal',
            'Goth',
            'Outdoorsy',
            'Party',
            'Sporty',
            'Theatrical',
            'Vacation',
            'Work',
          ])
          .exactOptional(),
        excludedetails: z.string().exactOptional(),
      }),
    )
    .output(z.array(NHClothingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNhClothingClothing: t.procedure
    .input(z.object({ clothing: z.string(), thumbsize: z.int().exactOptional() }))
    .output(NHClothingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNhEvents: t.procedure
    .input(
      z.object({
        date: z.string().exactOptional(),
        year: z.string().exactOptional(),
        month: z.string().exactOptional(),
        day: z.int().exactOptional(),
      }),
    )
    .output(z.array(NHEventSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNhFish: t.procedure
    .input(
      z.object({
        month: z.string().exactOptional(),
        excludedetails: z.string().exactOptional(),
        thumbsize: z.int().exactOptional(),
      }),
    )
    .output(z.array(NHFishSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNhFishFish: t.procedure
    .input(z.object({ fish: z.string(), thumbsize: z.int().exactOptional() }))
    .output(NHFishSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNhFossilsAll: t.procedure
    .input(z.object({ thumbsize: z.int().exactOptional() }))
    .output(z.array(NHFossilGroupWithIndividualFossilsNoMatchedSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNhFossilsAllFossil: t.procedure
    .input(z.object({ fossil: z.string(), thumbsize: z.int().exactOptional() }))
    .output(NHFossilGroupWithIndividualFossilsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNhFossilsGroups: t.procedure
    .input(z.object({ thumbsize: z.int().exactOptional() }))
    .output(z.array(NHFossilGroupSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNhFossilsGroupsFossilGroup: t.procedure
    .input(z.object({ fossil_group: z.string(), thumbsize: z.int().exactOptional() }))
    .output(NHFossilGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNhFossilsIndividuals: t.procedure
    .input(z.object({ thumbsize: z.int().exactOptional() }))
    .output(z.array(NHIndividualFossilSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNhFossilsIndividualsFossil: t.procedure
    .input(z.object({ fossil: z.string(), thumbsize: z.int().exactOptional() }))
    .output(NHIndividualFossilSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNhFurniture: t.procedure
    .input(
      z.object({
        category: z.enum(['Housewares', 'Miscellaneous', 'Wall-mounted']).exactOptional(),
        color: z
          .array(
            z.enum([
              'Aqua',
              'Beige',
              'Black',
              'Blue',
              'Brown',
              'Colorful',
              'Gray',
              'Green',
              'Orange',
              'Pink',
              'Purple',
              'Red',
              'White',
              'Yellow',
            ]),
          )
          .exactOptional(),
        excludedetails: z.string().exactOptional(),
      }),
    )
    .output(z.array(NHFurnitureSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNhFurnitureFurniture: t.procedure
    .input(z.object({ furniture: z.string(), thumbsize: z.int().exactOptional() }))
    .output(NHFurnitureSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNhInterior: t.procedure
    .input(
      z.object({
        color: z
          .array(
            z.enum([
              'Aqua',
              'Beige',
              'Black',
              'Blue',
              'Brown',
              'Colorful',
              'Gray',
              'Green',
              'Orange',
              'Pink',
              'Purple',
              'Red',
              'White',
              'Yellow',
            ]),
          )
          .exactOptional(),
        excludedetails: z.string().exactOptional(),
      }),
    )
    .output(z.array(NHInteriorSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNhInteriorItem: t.procedure
    .input(
      z.object({
        item: z.string(),
        color: z
          .array(
            z.enum([
              'Aqua',
              'Beige',
              'Black',
              'Blue',
              'Brown',
              'Colorful',
              'Gray',
              'Green',
              'Orange',
              'Pink',
              'Purple',
              'Red',
              'White',
              'Yellow',
            ]),
          )
          .exactOptional(),
        thumbsize: z.int().exactOptional(),
      }),
    )
    .output(NHInteriorSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNhItems: t.procedure
    .input(z.object({ excludedetails: z.string().exactOptional() }))
    .output(z.array(NHItemSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNhItemsItem: t.procedure
    .input(z.object({ item: z.string(), thumbsize: z.int().exactOptional() }))
    .output(NHItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNhPhotos: t.procedure
    .input(z.object({ excludedetails: z.string().exactOptional() }))
    .output(z.array(NHPhotoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNhPhotosItem: t.procedure
    .input(z.object({ item: z.string(), thumbsize: z.int().exactOptional() }))
    .output(NHPhotoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNhRecipes: t.procedure
    .input(
      z.object({
        material: z.string().exactOptional(),
        excludedetails: z.string().exactOptional(),
        thumbsize: z.int().exactOptional(),
      }),
    )
    .output(z.array(NHRecipeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNhRecipesItem: t.procedure
    .input(z.object({ item: z.string(), thumbsize: z.int().exactOptional() }))
    .output(NHRecipeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNhSea: t.procedure
    .input(
      z.object({
        month: z.string().exactOptional(),
        excludedetails: z.string().exactOptional(),
        thumbsize: z.int().exactOptional(),
      }),
    )
    .output(z.array(NHSeaCreatureSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNhSeaSeaCreature: t.procedure
    .input(z.object({ sea_creature: z.string(), thumbsize: z.int().exactOptional() }))
    .output(NHSeaCreatureSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNhTools: t.procedure
    .input(z.object({ excludedetails: z.string().exactOptional() }))
    .output(z.array(NHToolSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNhToolsTool: t.procedure
    .input(z.object({ tool: z.string(), thumbsize: z.int().exactOptional() }))
    .output(NHToolSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
