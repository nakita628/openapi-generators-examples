import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const meRouter = t.router({
  getMe: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMeVendorsVendor: t.procedure
    .input(
      v.object({
        vendor: v.pipe(
          v.picklist(['TESLA', 'BMW', 'AUDI', 'VOLKSWAGEN', 'HYUNDAI', 'PEUGEOT', 'NISSAN']),
          v.description('Vendor ID'),
          v.metadata({ examples: ['TESLA'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
