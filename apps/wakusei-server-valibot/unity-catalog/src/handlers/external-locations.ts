import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      max_results: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.maxValue(1000),
        ),
      ),
      page_token: v.optional(v.string()),
      include_browse: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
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
    v.object({
      name: v.string(),
      include_browse: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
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
  .input(
    v.object({
      name: v.string(),
      force: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
