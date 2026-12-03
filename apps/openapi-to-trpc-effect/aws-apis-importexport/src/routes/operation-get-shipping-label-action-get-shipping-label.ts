import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GenericStringSchema } from '../components'

const t = initTRPC.create()

export const OperationGetShippingLabelActionGetShippingLabelRouter = t.router({
  getOperationGetShippingLabelActionGetShippingLabel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          AWSAccessKeyId: Schema.String,
          Action: Schema.Literal('GetShippingLabel'),
          SignatureMethod: Schema.String,
          SignatureVersion: Schema.String,
          Timestamp: Schema.String,
          Version: Schema.Literal('2010-06-01'),
          Signature: Schema.String,
          jobIds: Schema.Array(GenericStringSchema),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specifies the name of the person responsible for shipping this package.',
            }),
          ),
          company: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Specifies the name of the company that will ship this package.',
            }),
          ),
          phoneNumber: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specifies the phone number of the person responsible for shipping this package.',
            }),
          ),
          country: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Specifies the name of your country for the return address.',
            }),
          ),
          stateOrProvince: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specifies the name of your state or your province for the return address.',
            }),
          ),
          city: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Specifies the name of your city for the return address.',
            }),
          ),
          postalCode: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Specifies the postal code for the return address.',
            }),
          ),
          street1: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specifies the first part of the street address for the return address, for example 1234 Main Street.',
            }),
          ),
          street2: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specifies the optional second part of the street address for the return address, for example Suite 100.',
            }),
          ),
          street3: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specifies the optional third part of the street address for the return address, for example c/o Jane Doe.',
            }),
          ),
          APIVersion: Schema.optionalKey(
            Schema.String.annotate({ description: 'Specifies the version of the client tool.' }),
          ),
          Operation: Schema.Literal('GetShippingLabel'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOperationGetShippingLabelActionGetShippingLabel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          AWSAccessKeyId: Schema.String,
          Action: Schema.Literal('GetShippingLabel'),
          SignatureMethod: Schema.String,
          SignatureVersion: Schema.String,
          Timestamp: Schema.String,
          Version: Schema.Literal('2010-06-01'),
          Signature: Schema.String,
          Operation: Schema.Literal('GetShippingLabel'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
