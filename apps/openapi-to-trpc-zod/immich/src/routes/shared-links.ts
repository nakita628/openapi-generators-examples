import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AssetIdsResponseDtoSchema,
  SharedLinkCreateDtoSchema,
  SharedLinkResponseDtoSchema,
} from '../components'

const t = initTRPC.create()

export const sharedLinksRouter = t.router({
  getSharedLinks: t.procedure
    .input(
      z.object({
        albumId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          )
          .exactOptional(),
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          )
          .exactOptional(),
      }),
    )
    .output(z.array(SharedLinkResponseDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSharedLinks: t.procedure
    .input(SharedLinkCreateDtoSchema)
    .output(SharedLinkResponseDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSharedLinksLogin: t.procedure
    .input(
      z.object({
        key: z.string().exactOptional(),
        slug: z.string().exactOptional(),
        password: z.string().meta({ description: 'Shared link password', examples: ['password'] }),
      }),
    )
    .output(SharedLinkResponseDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharedLinksMe: t.procedure
    .input(z.object({ key: z.string().exactOptional(), slug: z.string().exactOptional() }))
    .output(SharedLinkResponseDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharedLinksId: t.procedure
    .input(
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
      }),
    )
    .output(SharedLinkResponseDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSharedLinksId: t.procedure
    .input(
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSharedLinksId: t.procedure
    .input(
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        allowDownload: z.boolean().meta({ description: 'Allow downloads' }).exactOptional(),
        allowUpload: z.boolean().meta({ description: 'Allow uploads' }).exactOptional(),
        description: z
          .string()
          .nullable()
          .meta({ description: 'Link description' })
          .exactOptional(),
        expiresAt: z.iso
          .datetime({ offset: true })
          .regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          )
          .nullable()
          .meta({ description: 'Expiration date', examples: ['2024-01-01T00:00:00.000Z'] })
          .exactOptional(),
        password: z.string().nullable().meta({ description: 'Link password' }).exactOptional(),
        showMetadata: z.boolean().meta({ description: 'Show metadata' }).exactOptional(),
        slug: z.string().nullable().meta({ description: 'Custom URL slug' }).exactOptional(),
      }),
    )
    .output(SharedLinkResponseDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSharedLinksIdAssets: t.procedure
    .input(
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        assetIds: z
          .array(
            z
              .uuid()
              .regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
              ),
          )
          .meta({ description: 'Asset IDs' }),
      }),
    )
    .output(z.array(AssetIdsResponseDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSharedLinksIdAssets: t.procedure
    .input(
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        assetIds: z
          .array(
            z
              .uuid()
              .regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
              ),
          )
          .meta({ description: 'Asset IDs' }),
      }),
    )
    .output(z.array(AssetIdsResponseDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
