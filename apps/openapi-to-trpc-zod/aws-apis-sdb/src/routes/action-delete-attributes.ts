import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { BooleanSchema, DeletableAttributeSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const ActionDeleteAttributesRouter = t.router({
  getActionDeleteAttributes: t.procedure
    .input(
      z.object({
        AWSAccessKeyId: z.string(),
        Action: z.literal('DeleteAttributes'),
        SignatureMethod: z.string(),
        SignatureVersion: z.string(),
        Timestamp: z.string(),
        Version: z.literal('2009-04-15'),
        Signature: z.string(),
        DomainName: z.string(),
        ItemName: z.string(),
        Attributes: z.array(z.intersection(DeletableAttributeSchema, z.any())).exactOptional(),
        Expected: z
          .object({
            Name: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({ description: 'The name of the attribute involved in the condition.' }),
              )
              .exactOptional(),
            Value: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The value of an attribute. This value can only be specified when the <code>Exists</code> parameter is equal to <code>true</code>.',
                  }),
              )
              .exactOptional(),
            Exists: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A value specifying whether or not the specified attribute must exist with the specified value in order for the update condition to be satisfied. Specify <code>true</code> if the attribute must exist for the update condition to be satisfied. Specify <code>false</code> if the attribute should not exist in order for the update condition to be satisfied.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              " Specifies the conditions under which data should be updated. If an update condition is specified for a request, the data will only be updated if the condition is satisfied. For example, if an attribute with a specific name and value exists, or if a specific attribute doesn't exist. ",
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteAttributes: t.procedure
    .input(
      z.object({
        AWSAccessKeyId: z.string(),
        Action: z.literal('DeleteAttributes'),
        SignatureMethod: z.string(),
        SignatureVersion: z.string(),
        Timestamp: z.string(),
        Version: z.literal('2009-04-15'),
        Signature: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
