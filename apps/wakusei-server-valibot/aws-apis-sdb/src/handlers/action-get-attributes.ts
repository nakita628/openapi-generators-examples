import { os } from '@orpc/server'
import * as v from 'valibot'
import { StringSchema } from '../components'

export const getActionGetAttributes = os
  .route({
    method: 'GET',
    path: '/#Action=GetAttributes',
    description:
      '<p> Returns all of the attributes associated with the specified item. Optionally, the attributes returned can be limited to one or more attributes by specifying an attribute name parameter. </p> <p> If the item does not exist on the replica that was accessed for this operation, an empty set is returned. The system does not return an error as it cannot guarantee the item does not exist on other replicas. </p> <note> If GetAttributes is called without being passed any attribute names, all the attributes for the item are returned. </note>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      AWSAccessKeyId: v.string(),
      Action: v.literal('GetAttributes'),
      SignatureMethod: v.string(),
      SignatureVersion: v.string(),
      Timestamp: v.string(),
      Version: v.literal('2009-04-15'),
      Signature: v.string(),
      DomainName: v.string(),
      ItemName: v.string(),
      AttributeNames: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([StringSchema, v.any()])),
        ),
      ),
      ConsistentRead: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionGetAttributes = os
  .route({
    method: 'POST',
    path: '/#Action=GetAttributes',
    description:
      '<p> Returns all of the attributes associated with the specified item. Optionally, the attributes returned can be limited to one or more attributes by specifying an attribute name parameter. </p> <p> If the item does not exist on the replica that was accessed for this operation, an empty set is returned. The system does not return an error as it cannot guarantee the item does not exist on other replicas. </p> <note> If GetAttributes is called without being passed any attribute names, all the attributes for the item are returned. </note>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      AWSAccessKeyId: v.string(),
      Action: v.literal('GetAttributes'),
      SignatureMethod: v.string(),
      SignatureVersion: v.string(),
      Timestamp: v.string(),
      Version: v.literal('2009-04-15'),
      Signature: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
