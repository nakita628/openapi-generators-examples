import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { BooleanSchema, DeletableAttributeSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const ActionDeleteAttributesRouter = t.router({
  getActionDeleteAttributes: t.procedure
    .input(
      v.object({
        AWSAccessKeyId: v.string(),
        Action: v.literal('DeleteAttributes'),
        SignatureMethod: v.string(),
        SignatureVersion: v.string(),
        Timestamp: v.string(),
        Version: v.literal('2009-04-15'),
        Signature: v.string(),
        DomainName: v.string(),
        ItemName: v.string(),
        Attributes: v.optional(v.array(v.intersect([DeletableAttributeSchema, v.any()]))),
        Expected: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Name: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description('The name of the attribute involved in the condition.'),
                  ),
                ]),
                Value: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The value of an attribute. This value can only be specified when the <code>Exists</code> parameter is equal to <code>true</code>.',
                    ),
                  ),
                ]),
                Exists: v.intersect([
                  BooleanSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A value specifying whether or not the specified attribute must exist with the specified value in order for the update condition to be satisfied. Specify <code>true</code> if the attribute must exist for the update condition to be satisfied. Specify <code>false</code> if the attribute should not exist in order for the update condition to be satisfied.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              " Specifies the conditions under which data should be updated. If an update condition is specified for a request, the data will only be updated if the condition is satisfied. For example, if an attribute with a specific name and value exists, or if a specific attribute doesn't exist. ",
            ),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteAttributes: t.procedure
    .input(
      v.object({
        AWSAccessKeyId: v.string(),
        Action: v.literal('DeleteAttributes'),
        SignatureMethod: v.string(),
        SignatureVersion: v.string(),
        Timestamp: v.string(),
        Version: v.literal('2009-04-15'),
        Signature: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
