import { os } from '@orpc/server'
import * as z from 'zod'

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
    z.object({
      id: z
        .string()
        .min(1)
        .meta({ examples: ['123456789-ABc'] })
        .exactOptional(),
      linkedVendors: z
        .array(
          z.object({
            isValid: z
              .boolean()
              .meta({
                description:
                  'Whether the provided credentials are currently valid. A `false` value here indicates that a credential has become invalidated, and [Link User](#operation/postUsersUseridLink) should be used to get new credentials from this user.',
              })
              .exactOptional(),
            vendor: Paths1me1vendors1VendorDeleteParameters0Schema.exactOptional(),
          }),
        )
        .exactOptional(),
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
    z.object({
      vendor: z
        .enum(['TESLA', 'BMW', 'AUDI', 'VOLKSWAGEN', 'HYUNDAI', 'PEUGEOT', 'NISSAN'])
        .meta({ description: 'Vendor ID', examples: ['TESLA'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
