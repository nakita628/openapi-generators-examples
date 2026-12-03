import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CreateExternalLocationSchema,
  ExternalLocationInfoSchema,
  ListExternalLocationsResponseSchema,
} from '../components'

export const getExternalLocations = os
  .route({
    method: 'GET',
    path: '/external-locations',
    tags: ['External Locations'],
    summary: 'List external locations',
    description:
      'Gets an array of external locations (ExternalLocationInfo objects) from the metastore. The caller must be a metastore admin, the owner of the external location, or a user with some privilege on the external location.\nLocations visible only through BROWSE are included only with include_browse=true\nand return discovery metadata with browse_only=true.\n',
    successDescription: 'The external location list was successfully retrieved.',
  })
  .input(
    z.object({
      max_results: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().max(1000),
        )
        .exactOptional(),
      page_token: z.string().exactOptional(),
      include_browse: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(ListExternalLocationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postExternalLocations = os
  .route({
    method: 'POST',
    path: '/external-locations',
    tags: ['External Locations'],
    summary: 'Create an external location',
    description:
      'Creates a new external location entry in the metastore. The caller must be a metastore admin to be able to create external locations.\nEXPERIMENTAL: a location whose credential is `s3_compatible` must have an `s3://` URL;\notherwise the request fails with `INVALID_ARGUMENT`.\n',
    successDescription: 'The new external location was successfully created.',
  })
  .input(CreateExternalLocationSchema)
  .output(ExternalLocationInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExternalLocationsName = os
  .route({
    method: 'GET',
    path: '/external-locations/{name}',
    tags: ['External Locations'],
    summary: 'Get an external location',
    description:
      'Gets an external location from the metastore. The caller must be a metastore admin, the owner of the external location, or a user with some privilege on the external location.\nA BROWSE grant alone requires include_browse=true and returns discovery metadata\nwith browse_only=true.\n',
    successDescription: 'The external location was successfully retrieved.',
  })
  .input(
    z.object({ name: z.string(), include_browse: z.stringbool().default(false).exactOptional() }),
  )
  .output(ExternalLocationInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteExternalLocationsName = os
  .route({
    method: 'DELETE',
    path: '/external-locations/{name}',
    tags: ['External Locations'],
    summary: 'Delete an external location',
    description:
      'Deletes the specified external location from the metastore.\nThe caller must be a metastore admin, the external location owner,\nor have MANAGE on the external location.\nUnless force is true, the deletion fails while the location is in use: a table, volume\nor registered model is stored under it, a catalog or schema keeps its managed storage\nunder it, or a storage cleanup is pending there.',
    successDescription: 'The external location was successfully deleted.',
  })
  .input(z.object({ name: z.string(), force: z.stringbool().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchExternalLocationsName = os
  .route({
    method: 'PATCH',
    path: '/external-locations/{name}',
    tags: ['External Locations'],
    summary: 'Update an external location',
    description:
      'Updates an external location in the metastore.\nThe caller must be a metastore admin, the external location owner,\nor have MANAGE on the external location.\nUnless force is true, changing the url fails if the location is in use (as described for\ndeleting it), unless the new url is the same as, or a parent of, the old one.\nEXPERIMENTAL: a location whose credential is `s3_compatible` must have an `s3://` URL;\notherwise the request fails with `INVALID_ARGUMENT`.',
    successDescription: 'The external location was successfully updated.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
