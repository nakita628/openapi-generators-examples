import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  MicrosoftGraphPlaceCollectionResponseSchema,
  MicrosoftGraphPlaceSchema,
  MicrosoftGraphRoomCollectionResponseSchema,
  MicrosoftGraphRoomSchema,
} from '../components'

const t = initTRPC.create()

export const placesRouter = t.router({
  getPlaces: t.procedure
    .input(
      v.partial(
        v.object({
          $top: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $skip: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $search: v.string(),
          $filter: v.string(),
          $count: v.boolean(),
          $orderby: v.pipe(
            v.array(
              v.picklist([
                'id',
                'id desc',
                'address',
                'address desc',
                'displayName',
                'displayName desc',
                'geoCoordinates',
                'geoCoordinates desc',
                'phone',
                'phone desc',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(v.picklist(['id', 'address', 'displayName', 'geoCoordinates', 'phone'])),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
    )
    .output(MicrosoftGraphPlaceCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlaces: t.procedure
    .input(MicrosoftGraphPlaceSchema)
    .output(MicrosoftGraphPlaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlacesCount: t.procedure
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlacesMicrosoftGraphRoom: t.procedure
    .input(
      v.partial(
        v.object({
          $top: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $skip: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $search: v.string(),
          $filter: v.string(),
          $count: v.boolean(),
          $orderby: v.pipe(
            v.array(
              v.picklist([
                'id',
                'id desc',
                'address',
                'address desc',
                'displayName',
                'displayName desc',
                'geoCoordinates',
                'geoCoordinates desc',
                'phone',
                'phone desc',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(v.picklist(['id', 'address', 'displayName', 'geoCoordinates', 'phone'])),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
    )
    .output(MicrosoftGraphRoomCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlacesMicrosoftGraphRoomCount: t.procedure
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlacesPlaceId: t.procedure
    .input(
      v.object({
        'place-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'address', 'displayName', 'geoCoordinates', 'phone'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphPlaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlacesPlaceId: t.procedure.input(v.object({ 'place-id': v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchPlacesPlaceId: t.procedure
    .input(v.object({ 'place-id': v.string(), body: MicrosoftGraphPlaceSchema }))
    .output(MicrosoftGraphPlaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlacesPlaceIdMicrosoftGraphRoom: t.procedure
    .input(
      v.object({
        'place-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'address', 'displayName', 'geoCoordinates', 'phone'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphRoomSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
