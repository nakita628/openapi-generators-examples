import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          hasfake: Schema.optionalKey(Schema.String),
          excludedetails: Schema.optionalKey(Schema.String),
          thumbsize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(NHArtworkSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNhArtArtwork: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          artwork: Schema.String,
          thumbsize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NHArtworkSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNhBugs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          month: Schema.optionalKey(Schema.String),
          excludedetails: Schema.optionalKey(Schema.String),
          thumbsize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(NHBugSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNhBugsBug: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bug: Schema.String,
          thumbsize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NHBugSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNhClothing: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          category: Schema.optionalKey(
            Schema.Literals([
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
          ),
          color: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          style: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['Active', 'Cool', 'Cute', 'Elegant', 'Gorgeous', 'Simple']),
            ),
          ),
          labeltheme: Schema.optionalKey(
            Schema.Literals([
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
          ),
          excludedetails: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(NHClothingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNhClothingClothing: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          clothing: Schema.String,
          thumbsize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NHClothingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNhEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          date: Schema.optionalKey(Schema.String),
          year: Schema.optionalKey(Schema.String),
          month: Schema.optionalKey(Schema.String),
          day: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(NHEventSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNhFish: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          month: Schema.optionalKey(Schema.String),
          excludedetails: Schema.optionalKey(Schema.String),
          thumbsize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(NHFishSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNhFishFish: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fish: Schema.String,
          thumbsize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NHFishSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNhFossilsAll: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ thumbsize: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Array(NHFossilGroupWithIndividualFossilsNoMatchedSchema)),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNhFossilsAllFossil: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fossil: Schema.String,
          thumbsize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NHFossilGroupWithIndividualFossilsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNhFossilsGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ thumbsize: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(NHFossilGroupSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNhFossilsGroupsFossilGroup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fossil_group: Schema.String,
          thumbsize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NHFossilGroupSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNhFossilsIndividuals: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ thumbsize: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(NHIndividualFossilSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNhFossilsIndividualsFossil: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fossil: Schema.String,
          thumbsize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NHIndividualFossilSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNhFurniture: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          category: Schema.optionalKey(
            Schema.Literals(['Housewares', 'Miscellaneous', 'Wall-mounted']),
          ),
          color: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          excludedetails: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(NHFurnitureSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNhFurnitureFurniture: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          furniture: Schema.String,
          thumbsize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NHFurnitureSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNhInterior: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          color: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          excludedetails: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(NHInteriorSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNhInteriorItem: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          item: Schema.String,
          color: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          thumbsize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NHInteriorSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNhItems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ excludedetails: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(NHItemSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNhItemsItem: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          item: Schema.String,
          thumbsize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NHItemSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNhPhotos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ excludedetails: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(NHPhotoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNhPhotosItem: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          item: Schema.String,
          thumbsize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NHPhotoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNhRecipes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          material: Schema.optionalKey(Schema.String),
          excludedetails: Schema.optionalKey(Schema.String),
          thumbsize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(NHRecipeSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNhRecipesItem: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          item: Schema.String,
          thumbsize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NHRecipeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNhSea: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          month: Schema.optionalKey(Schema.String),
          excludedetails: Schema.optionalKey(Schema.String),
          thumbsize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(NHSeaCreatureSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNhSeaSeaCreature: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sea_creature: Schema.String,
          thumbsize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NHSeaCreatureSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNhTools: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ excludedetails: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(NHToolSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNhToolsTool: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tool: Schema.String,
          thumbsize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NHToolSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
