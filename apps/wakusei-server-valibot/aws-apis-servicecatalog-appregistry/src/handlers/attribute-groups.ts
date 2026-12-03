import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  CreateAttributeGroupResponseSchema,
  DeleteAttributeGroupResponseSchema,
  GetAttributeGroupResponseSchema,
  ListAttributeGroupsResponseSchema,
  TagValueSchema,
  UpdateAttributeGroupResponseSchema,
} from '../components'

export const getAttributeGroups = os
  .route({
    method: 'GET',
    path: '/attribute-groups',
    description: 'Lists all attribute groups which you have access to. Results are paginated.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      nextToken: v.optional(
        v.pipe(v.string(), v.regex(/[A-Za-z0-9+\/=]+/), v.minCodePoints(1), v.maxCodePoints(2024)),
      ),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
      ),
    }),
  )
  .output(ListAttributeGroupsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAttributeGroups = os
  .route({
    method: 'POST',
    path: '/attribute-groups',
    description:
      "Creates a new attribute group as a container for user-defined attributes. This feature enables users to have full control over their cloud application's metadata in a rich machine-readable format to facilitate integration with automated workflows and third-party tools.",
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    v.object({
      name: v.pipe(
        v.pipe(v.string(), v.regex(/[-.\w]+/), v.minCodePoints(1), v.maxCodePoints(256)),
        v.description('The name of the attribute group.'),
      ),
      description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(1024)),
          v.description('The description of the attribute group that the user provides.'),
        ),
      ),
      attributes: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/[\u0009\u000A\u000D\u0020-\u00FF]+/),
          v.minCodePoints(1),
          v.maxCodePoints(8000),
        ),
        v.description(
          'A JSON string in the form of nested key-value pairs that represent the attributes in the group and describes an application and its components.',
        ),
      ),
      tags: v.optional(
        v.pipe(
          v.record(v.string(), TagValueSchema),
          v.description('Key-value pairs you can use to associate with the attribute group.'),
        ),
      ),
      clientToken: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9][a-zA-Z0-9_-]*/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        v.description(
          'A unique identifier that you provide to ensure idempotency. If you retry a request that completed successfully using the same client token and the same parameters, the retry succeeds without performing any further actions. If you retry a successful request using the same client token, but one or more of the parameters are different, the retry fails.',
        ),
      ),
    }),
  )
  .output(CreateAttributeGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAttributeGroupsAttributeGroup = os
  .route({
    method: 'GET',
    path: '/attribute-groups/{attributeGroup}',
    description:
      ' Retrieves an attribute group by its ARN, ID, or name. The attribute group can be specified by its ARN, ID, or name. ',
    successDescription: 'Success',
  })
  .input(
    v.object({
      attributeGroup: v.pipe(
        v.string(),
        v.regex(
          /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/attribute-groups\/[-.\w]+)/,
        ),
        v.minCodePoints(1),
        v.maxCodePoints(512),
      ),
    }),
  )
  .output(GetAttributeGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAttributeGroupsAttributeGroup = os
  .route({
    method: 'DELETE',
    path: '/attribute-groups/{attributeGroup}',
    description:
      'Deletes an attribute group, specified either by its attribute group ID, name, or ARN.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      attributeGroup: v.pipe(
        v.string(),
        v.regex(
          /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/attribute-groups\/[-.\w]+)/,
        ),
        v.minCodePoints(1),
        v.maxCodePoints(512),
      ),
    }),
  )
  .output(DeleteAttributeGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAttributeGroupsAttributeGroup = os
  .route({
    method: 'PATCH',
    path: '/attribute-groups/{attributeGroup}',
    description: 'Updates an existing attribute group with new details. ',
    successDescription: 'Success',
  })
  .input(
    v.object({
      attributeGroup: v.pipe(
        v.string(),
        v.regex(
          /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/attribute-groups\/[-.\w]+)/,
        ),
        v.minCodePoints(1),
        v.maxCodePoints(512),
      ),
      name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/[-.\w]+/), v.minCodePoints(1), v.maxCodePoints(256)),
          v.description(
            'Deprecated: The new name of the attribute group. The name must be unique in the region in which you are updating the attribute group. Please do not use this field as we have stopped supporting name updates.',
          ),
        ),
      ),
      description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(1024)),
          v.description('The description of the attribute group that the user provides.'),
        ),
      ),
      attributes: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[\u0009\u000A\u000D\u0020-\u00FF]+/),
            v.minCodePoints(1),
            v.maxCodePoints(8000),
          ),
          v.description(
            'A JSON string in the form of nested key-value pairs that represent the attributes in the group and describes an application and its components.',
          ),
        ),
      ),
    }),
  )
  .output(UpdateAttributeGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
