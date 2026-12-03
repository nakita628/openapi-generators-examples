import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(z.enum(['id', 'address', 'displayName', 'geoCoordinates', 'phone']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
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
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlacesMicrosoftGraphRoom: t.procedure
    .input(
      z.object({
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(z.enum(['id', 'address', 'displayName', 'geoCoordinates', 'phone']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphRoomCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlacesMicrosoftGraphRoomCount: t.procedure
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlacesPlaceId: t.procedure
    .input(
      z.object({
        'place-id': z.string(),
        $select: z
          .array(z.enum(['id', 'address', 'displayName', 'geoCoordinates', 'phone']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphPlaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlacesPlaceId: t.procedure.input(z.object({ 'place-id': z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchPlacesPlaceId: t.procedure
    .input(z.object({ 'place-id': z.string(), body: MicrosoftGraphPlaceSchema }))
    .output(MicrosoftGraphPlaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlacesPlaceIdMicrosoftGraphRoom: t.procedure
    .input(
      z.object({
        'place-id': z.string(),
        $select: z
          .array(z.enum(['id', 'address', 'displayName', 'geoCoordinates', 'phone']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphRoomSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
