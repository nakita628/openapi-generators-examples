import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      AWSAccessKeyId: type('string'),
      Action: type("'GetAttributes'"),
      SignatureMethod: type('string'),
      SignatureVersion: type('string'),
      Timestamp: type('string'),
      Version: type("'2009-04-15'"),
      Signature: type('string'),
      DomainName: type('string'),
      ItemName: type('string'),
      'AttributeNames?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(StringSchema).and('unknown')).array(),
      ),
      'ConsistentRead?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    type({
      AWSAccessKeyId: type('string'),
      Action: type("'GetAttributes'"),
      SignatureMethod: type('string'),
      SignatureVersion: type('string'),
      Timestamp: type('string'),
      Version: type("'2009-04-15'"),
      Signature: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
