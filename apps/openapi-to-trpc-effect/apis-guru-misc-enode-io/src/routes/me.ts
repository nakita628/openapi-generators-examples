import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const meRouter = t.router({
  getMe: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({ jsonSchemaExamples: ['123456789-ABc'] }),
          ),
          linkedVendors: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                isValid: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Whether the provided credentials are currently valid. A `false` value here indicates that a credential has become invalidated, and [Link User](#operation/postUsersUseridLink) should be used to get new credentials from this user.',
                  }),
                ),
                vendor: Schema.optionalKey(Paths1me1vendors1VendorDeleteParameters0Schema),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          vendor: Schema.Literals([
            'TESLA',
            'BMW',
            'AUDI',
            'VOLKSWAGEN',
            'HYUNDAI',
            'PEUGEOT',
            'NISSAN',
          ]).annotate({ description: 'Vendor ID', jsonSchemaExamples: ['TESLA'] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
