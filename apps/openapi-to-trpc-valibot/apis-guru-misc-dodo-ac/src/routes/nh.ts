import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          hasfake: v.string(),
          excludedetails: v.string(),
          thumbsize: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(v.array(NHArtworkSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNhArtArtwork: t.procedure
    .input(
      v.object({ artwork: v.string(), thumbsize: v.optional(v.pipe(v.number(), v.integer())) }),
    )
    .output(NHArtworkSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNhBugs: t.procedure
    .input(
      v.partial(
        v.object({
          month: v.string(),
          excludedetails: v.string(),
          thumbsize: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(v.array(NHBugSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNhBugsBug: t.procedure
    .input(v.object({ bug: v.string(), thumbsize: v.optional(v.pipe(v.number(), v.integer())) }))
    .output(NHBugSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNhClothing: t.procedure
    .input(
      v.partial(
        v.object({
          category: v.picklist([
            'Tops',
            'Bottoms',
            'Dress-up',
            'Headwear',
            'Accessories',
            'Socks',
            'Shoes',
            'Bags',
            'Umbrellas',
          ]),
          color: v.array(
            v.picklist([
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
          ),
          style: v.array(v.picklist(['Active', 'Cool', 'Cute', 'Elegant', 'Gorgeous', 'Simple'])),
          labeltheme: v.picklist([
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
          ]),
          excludedetails: v.string(),
        }),
      ),
    )
    .output(v.array(NHClothingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNhClothingClothing: t.procedure
    .input(
      v.object({ clothing: v.string(), thumbsize: v.optional(v.pipe(v.number(), v.integer())) }),
    )
    .output(NHClothingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNhEvents: t.procedure
    .input(
      v.partial(
        v.object({
          date: v.string(),
          year: v.string(),
          month: v.string(),
          day: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(v.array(NHEventSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNhFish: t.procedure
    .input(
      v.partial(
        v.object({
          month: v.string(),
          excludedetails: v.string(),
          thumbsize: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(v.array(NHFishSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNhFishFish: t.procedure
    .input(v.object({ fish: v.string(), thumbsize: v.optional(v.pipe(v.number(), v.integer())) }))
    .output(NHFishSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNhFossilsAll: t.procedure
    .input(v.partial(v.object({ thumbsize: v.pipe(v.number(), v.integer()) })))
    .output(v.array(NHFossilGroupWithIndividualFossilsNoMatchedSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNhFossilsAllFossil: t.procedure
    .input(v.object({ fossil: v.string(), thumbsize: v.optional(v.pipe(v.number(), v.integer())) }))
    .output(NHFossilGroupWithIndividualFossilsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNhFossilsGroups: t.procedure
    .input(v.partial(v.object({ thumbsize: v.pipe(v.number(), v.integer()) })))
    .output(v.array(NHFossilGroupSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNhFossilsGroupsFossilGroup: t.procedure
    .input(
      v.object({
        fossil_group: v.string(),
        thumbsize: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(NHFossilGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNhFossilsIndividuals: t.procedure
    .input(v.partial(v.object({ thumbsize: v.pipe(v.number(), v.integer()) })))
    .output(v.array(NHIndividualFossilSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNhFossilsIndividualsFossil: t.procedure
    .input(v.object({ fossil: v.string(), thumbsize: v.optional(v.pipe(v.number(), v.integer())) }))
    .output(NHIndividualFossilSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNhFurniture: t.procedure
    .input(
      v.partial(
        v.object({
          category: v.picklist(['Housewares', 'Miscellaneous', 'Wall-mounted']),
          color: v.array(
            v.picklist([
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
          ),
          excludedetails: v.string(),
        }),
      ),
    )
    .output(v.array(NHFurnitureSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNhFurnitureFurniture: t.procedure
    .input(
      v.object({ furniture: v.string(), thumbsize: v.optional(v.pipe(v.number(), v.integer())) }),
    )
    .output(NHFurnitureSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNhInterior: t.procedure
    .input(
      v.partial(
        v.object({
          color: v.array(
            v.picklist([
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
          ),
          excludedetails: v.string(),
        }),
      ),
    )
    .output(v.array(NHInteriorSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNhInteriorItem: t.procedure
    .input(
      v.object({
        item: v.string(),
        color: v.optional(
          v.array(
            v.picklist([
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
          ),
        ),
        thumbsize: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(NHInteriorSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNhItems: t.procedure
    .input(v.partial(v.object({ excludedetails: v.string() })))
    .output(v.array(NHItemSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNhItemsItem: t.procedure
    .input(v.object({ item: v.string(), thumbsize: v.optional(v.pipe(v.number(), v.integer())) }))
    .output(NHItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNhPhotos: t.procedure
    .input(v.partial(v.object({ excludedetails: v.string() })))
    .output(v.array(NHPhotoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNhPhotosItem: t.procedure
    .input(v.object({ item: v.string(), thumbsize: v.optional(v.pipe(v.number(), v.integer())) }))
    .output(NHPhotoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNhRecipes: t.procedure
    .input(
      v.partial(
        v.object({
          material: v.string(),
          excludedetails: v.string(),
          thumbsize: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(v.array(NHRecipeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNhRecipesItem: t.procedure
    .input(v.object({ item: v.string(), thumbsize: v.optional(v.pipe(v.number(), v.integer())) }))
    .output(NHRecipeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNhSea: t.procedure
    .input(
      v.partial(
        v.object({
          month: v.string(),
          excludedetails: v.string(),
          thumbsize: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(v.array(NHSeaCreatureSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNhSeaSeaCreature: t.procedure
    .input(
      v.object({
        sea_creature: v.string(),
        thumbsize: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(NHSeaCreatureSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNhTools: t.procedure
    .input(v.partial(v.object({ excludedetails: v.string() })))
    .output(v.array(NHToolSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNhToolsTool: t.procedure
    .input(v.object({ tool: v.string(), thumbsize: v.optional(v.pipe(v.number(), v.integer())) }))
    .output(NHToolSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
