import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'nextToken?': type('string')
        .and(/[A-Za-z0-9+\/=]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2024 || ctx.mustBe('at most 2024 characters')),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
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
    type({
      name: type('string')
        .and(/[-.\w]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The name of the attribute group.'),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe('The description of the attribute group that the user provides.'),
      attributes: type('string')
        .and(/[\u0009\u000A\u000D\u0020-\u00FF]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 8000 || ctx.mustBe('at most 8000 characters'))
        .describe(
          'A JSON string in the form of nested key-value pairs that represent the attributes in the group and describes an application and its components.',
        ),
      'tags?': type({ '[string]': TagValueSchema }).describe(
        'Key-value pairs you can use to associate with the attribute group.',
      ),
      clientToken: type('string')
        .and(/[a-zA-Z0-9][a-zA-Z0-9_-]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe(
          'A unique identifier that you provide to ensure idempotency. If you retry a request that completed successfully using the same client token and the same parameters, the retry succeeds without performing any further actions. If you retry a successful request using the same client token, but one or more of the parameters are different, the retry fails.',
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
    type({
      attributeGroup: type('string')
        .and(
          /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/attribute-groups\/[-.\w]+)/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters')),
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
    type({
      attributeGroup: type('string')
        .and(
          /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/attribute-groups\/[-.\w]+)/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters')),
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
    type({
      attributeGroup: type('string')
        .and(
          /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/attribute-groups\/[-.\w]+)/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters')),
      'name?': type('string')
        .and(/[-.\w]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe(
          'Deprecated: The new name of the attribute group. The name must be unique in the region in which you are updating the attribute group. Please do not use this field as we have stopped supporting name updates.',
        ),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe('The description of the attribute group that the user provides.'),
      'attributes?': type('string')
        .and(/[\u0009\u000A\u000D\u0020-\u00FF]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 8000 || ctx.mustBe('at most 8000 characters'))
        .describe(
          'A JSON string in the form of nested key-value pairs that represent the attributes in the group and describes an application and its components.',
        ),
    }),
  )
  .output(UpdateAttributeGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
