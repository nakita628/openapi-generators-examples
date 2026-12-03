import { os } from '@orpc/server'
import * as v from 'valibot'

export const getMe = os
  .route({
    method: 'GET',
    path: '/me',
    tags: ['Me'],
    summary: 'Get My User',
    description:
      'Returns metadata about the authenticated User, including a list of vendors for which the user has provided credentials.',
    successDescription: 'Successful',
  })
  .output(
    v.partial(
      v.object({
        id: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.metadata({ examples: ['123456789-ABc'] }),
        ),
        linkedVendors: v.array(
          v.partial(
            v.object({
              isValid: v.pipe(
                v.boolean(),
                v.description(
                  'Whether the provided credentials are currently valid. A `false` value here indicates that a credential has become invalidated, and [Link User](#operation/postUsersUseridLink) should be used to get new credentials from this user.',
                ),
              ),
              vendor: Paths1me1vendors1VendorDeleteParameters0Schema,
            }),
          ),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMeVendorsVendor = os
  .route({
    method: 'DELETE',
    path: '/me/vendors/{vendor}',
    tags: ['Me'],
    summary: 'Disconnect Vendor',
    description:
      "Disconnect a single Vendor from the User's account.\n\nAll stored data about their Vendor account will be deleted, and any vehicles that were provided by that Vendor will disappear from the system.",
    successStatus: 204,
  })
  .input(
    v.object({
      vendor: v.pipe(
        v.picklist(['TESLA', 'BMW', 'AUDI', 'VOLKSWAGEN', 'HYUNDAI', 'PEUGEOT', 'NISSAN']),
        v.description('Vendor ID'),
        v.metadata({ examples: ['TESLA'] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
