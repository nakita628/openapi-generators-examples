import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  BatchResponseSimplePublicObjectSchema,
  CollectionResponseSimplePublicObjectWithAssociationsForwardPagingSchema,
  SimplePublicObjectIdSchema,
  SimplePublicObjectWithAssociationsSchema,
} from './components'

export const contract = {
  getCrmObjects202609ObjectType: oc
    .route({
      method: 'GET',
      path: '/crm/objects/2026-09/{objectType}',
      tags: ['Basic'],
      summary: 'Retrieve price books',
      description:
        'Read a page of objects of a specified type in your HubSpot account. You can control the data returned by specifying properties, associations, and whether to include archived records. This endpoint supports pagination through the use of a cursor token.',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
        after: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        archived: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.metadata({ type: 'boolean', examples: [null] }),
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
              ),
              'false',
            ),
            v.metadata({ examples: [null], default: false }),
          ),
        ),
        associations: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.metadata({
                type: 'array',
                items: { type: 'string', examples: [null] },
                examples: [null],
              }),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({
                  type: 'integer',
                  format: 'int32',
                  minimum: -2147483648,
                  maximum: 2147483647,
                  examples: [null],
                }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '10',
            ),
            v.metadata({ examples: [null], default: 10 }),
          ),
        ),
        properties: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.metadata({
                type: 'array',
                items: { type: 'string', examples: [null] },
                examples: [null],
              }),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        propertiesWithHistory: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.metadata({
                type: 'array',
                items: { type: 'string', examples: [null] },
                examples: [null],
              }),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
    )
    .output(CollectionResponseSimplePublicObjectWithAssociationsForwardPagingSchema),
  postCrmObjects202609ObjectTypeBatchRead: oc
    .route({
      method: 'POST',
      path: '/crm/objects/2026-09/{objectType}/batch/read',
      tags: ['Batch'],
      summary: 'Retrieve a batch of price books',
      description:
        "Retrieve a batch of CRM objects by their internal IDs or unique property values. This endpoint allows you to specify the properties and their history to be included in the response. It is useful for efficiently fetching multiple objects' data in a single request.",
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
        archived: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.metadata({ type: 'boolean', examples: [null] }),
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
              ),
              'false',
            ),
            v.metadata({ examples: [null], default: false }),
          ),
        ),
        idProperty: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A string representing the name of a property whose values are unique for this object type.',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        inputs: v.pipe(
          v.array(SimplePublicObjectIdSchema),
          v.description(
            'An array of SimplePublicObjectId objects, each containing an ID of a CRM object to be read.',
          ),
          v.metadata({ examples: [null] }),
        ),
        properties: v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
          v.description(
            'An array of strings representing the properties to be returned in the response. If any specified properties are not present on the requested objects, they will be ignored.',
          ),
          v.metadata({ examples: [null] }),
        ),
        propertiesWithHistory: v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
          v.description(
            'An array of strings representing the properties to be returned along with their history of previous values. If any specified properties are not present on the requested objects, they will be ignored. Using this parameter may reduce the maximum number of objects that can be read in a single request.',
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(BatchResponseSimplePublicObjectSchema),
  getCrmObjects202609ObjectTypeObjectId: oc
    .route({
      method: 'GET',
      path: '/crm/objects/2026-09/{objectType}/{objectId}',
      tags: ['Basic'],
      summary: 'Retrieve a price book',
      description:
        'Read an object identified by `{objectId}`. By default, `{objectId}` refers to the internal object ID, but you can specify any unique property value using the `idProperty` query parameter. Use the `properties` query parameter to control which properties are returned in the response.',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        objectId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
        archived: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.metadata({ type: 'boolean', examples: [null] }),
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
              ),
              'false',
            ),
            v.metadata({ examples: [null], default: false }),
          ),
        ),
        associations: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.metadata({
                type: 'array',
                items: { type: 'string', examples: [null] },
                examples: [null],
              }),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        idProperty: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        properties: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.metadata({
                type: 'array',
                items: { type: 'string', examples: [null] },
                examples: [null],
              }),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        propertiesWithHistory: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.metadata({
                type: 'array',
                items: { type: 'string', examples: [null] },
                examples: [null],
              }),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
    )
    .output(SimplePublicObjectWithAssociationsSchema),
}
