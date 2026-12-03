import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CreateExternalLocationSchema,
  ExternalLocationInfoSchema,
  ListExternalLocationsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const externalLocationsRouter = t.router({
  getExternalLocations: t.procedure
    .input(
      v.object({
        max_results: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.maxValue(1000),
          ),
        ),
        page_token: v.optional(v.string()),
        include_browse: v.optional(v.boolean(), false),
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
    .input(v.object({ name: v.string(), include_browse: v.optional(v.boolean(), false) }))
    .output(ExternalLocationInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteExternalLocationsName: t.procedure
    .input(v.object({ name: v.string(), force: v.optional(v.boolean()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchExternalLocationsName: t.procedure
    .input(
      v.object({
        name: v.string(),
        url: v.optional(v.pipe(v.string(), v.description('Path URL of the external location.'))),
        credential_name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Name of the storage credential used with this location. Setting it on an external location whose credential was force-deleted repairs the location.',
            ),
          ),
        ),
        comment: v.optional(
          v.pipe(v.string(), v.description('User-provided free-form text description.')),
        ),
        owner: v.optional(
          v.pipe(
            v.string(),
            v.description('Username of the new owner. The user must already exist.'),
          ),
        ),
        new_name: v.optional(
          v.pipe(v.string(), v.description('New name for the external location.')),
        ),
        force: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Force the url change even if the external location is in use.'),
          ),
        ),
      }),
    )
    .output(ExternalLocationInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
