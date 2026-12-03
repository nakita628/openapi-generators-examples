import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CreateExternalLocationSchema,
  ExternalLocationInfoSchema,
  ListExternalLocationsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const externalLocationsRouter = t.router({
  getExternalLocations: t.procedure
    .input(
      z.object({
        max_results: z.int32().max(1000).exactOptional(),
        page_token: z.string().exactOptional(),
        include_browse: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(ListExternalLocationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExternalLocations: t.procedure
    .input(CreateExternalLocationSchema)
    .output(ExternalLocationInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExternalLocationsName: t.procedure
    .input(
      z.object({ name: z.string(), include_browse: z.boolean().default(false).exactOptional() }),
    )
    .output(ExternalLocationInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteExternalLocationsName: t.procedure
    .input(z.object({ name: z.string(), force: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchExternalLocationsName: t.procedure
    .input(
      z.object({
        name: z.string(),
        url: z.string().meta({ description: 'Path URL of the external location.' }).exactOptional(),
        credential_name: z
          .string()
          .meta({
            description:
              'Name of the storage credential used with this location. Setting it on an external location whose credential was force-deleted repairs the location.',
          })
          .exactOptional(),
        comment: z
          .string()
          .meta({ description: 'User-provided free-form text description.' })
          .exactOptional(),
        owner: z
          .string()
          .meta({ description: 'Username of the new owner. The user must already exist.' })
          .exactOptional(),
        new_name: z
          .string()
          .meta({ description: 'New name for the external location.' })
          .exactOptional(),
        force: z
          .boolean()
          .meta({ description: 'Force the url change even if the external location is in use.' })
          .exactOptional(),
      }),
    )
    .output(ExternalLocationInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
