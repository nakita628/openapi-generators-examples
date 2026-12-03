import { os } from '@orpc/server'
import * as v from 'valibot'
import { BooleanSchema, DeletableAttributeSchema, StringSchema } from '../components'

export const getActionDeleteAttributes = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteAttributes',
    description:
      '<p> Deletes one or more attributes associated with an item. If all attributes of the item are deleted, the item is deleted. </p> <note> If <code>DeleteAttributes</code> is called without being passed any attributes or values specified, all the attributes for the item are deleted. </note> <p> <code>DeleteAttributes</code> is an idempotent operation; running it multiple times on the same item or attribute does not result in an error response. </p> <p> Because Amazon SimpleDB makes multiple copies of item data and uses an eventual consistency update model, performing a <a>GetAttributes</a> or <a>Select</a> operation (read) immediately after a <code>DeleteAttributes</code> or <a>PutAttributes</a> operation (write) might not return updated item data. </p>',
    successDescription: 'Success',
  })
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
      Attributes: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([DeletableAttributeSchema, v.any()])),
        ),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteAttributes = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteAttributes',
    description:
      '<p> Deletes one or more attributes associated with an item. If all attributes of the item are deleted, the item is deleted. </p> <note> If <code>DeleteAttributes</code> is called without being passed any attributes or values specified, all the attributes for the item are deleted. </note> <p> <code>DeleteAttributes</code> is an idempotent operation; running it multiple times on the same item or attribute does not result in an error response. </p> <p> Because Amazon SimpleDB makes multiple copies of item data and uses an eventual consistency update model, performing a <a>GetAttributes</a> or <a>Select</a> operation (read) immediately after a <code>DeleteAttributes</code> or <a>PutAttributes</a> operation (write) might not return updated item data. </p>',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
