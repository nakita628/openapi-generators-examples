import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const meRouter = t.router({
  getMe: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMeVendorsVendor: t.procedure
    .input(
      z.object({
        vendor: z
          .enum(['TESLA', 'BMW', 'AUDI', 'VOLKSWAGEN', 'HYUNDAI', 'PEUGEOT', 'NISSAN'])
          .meta({ description: 'Vendor ID', examples: ['TESLA'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
