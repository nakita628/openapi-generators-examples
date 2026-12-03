import { os } from '@orpc/server'
import { type } from 'arktype'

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
    type({
      'id?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'linkedVendors?': type(
        type({
          'isValid?': type('boolean').describe(
            'Whether the provided credentials are currently valid. A `false` value here indicates that a credential has become invalidated, and [Link User](#operation/postUsersUseridLink) should be used to get new credentials from this user.',
          ),
          'vendor?': Paths1me1vendors1VendorDeleteParameters0Schema,
        }),
      ).array(),
    }),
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
    type({
      vendor: type(
        "'TESLA' | 'BMW' | 'AUDI' | 'VOLKSWAGEN' | 'HYUNDAI' | 'PEUGEOT' | 'NISSAN'",
      ).describe('Vendor ID'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
