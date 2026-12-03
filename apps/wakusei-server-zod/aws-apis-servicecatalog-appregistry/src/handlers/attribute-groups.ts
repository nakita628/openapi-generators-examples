import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      nextToken: z
        .string()
        .regex(/[A-Za-z0-9+\/=]+/)
        .min(1)
        .max(2024)
        .exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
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
    z.object({
      name: z
        .string()
        .regex(/[-.\w]+/)
        .min(1)
        .max(256)
        .meta({ description: 'The name of the attribute group.' }),
      description: z
        .string()
        .max(1024)
        .meta({ description: 'The description of the attribute group that the user provides.' })
        .exactOptional(),
      attributes: z
        .string()
        .regex(/[\u0009\u000A\u000D\u0020-\u00FF]+/)
        .min(1)
        .max(8000)
        .meta({
          description:
            'A JSON string in the form of nested key-value pairs that represent the attributes in the group and describes an application and its components.',
        }),
      tags: z
        .record(z.string(), TagValueSchema)
        .meta({ description: 'Key-value pairs you can use to associate with the attribute group.' })
        .exactOptional(),
      clientToken: z
        .string()
        .regex(/[a-zA-Z0-9][a-zA-Z0-9_-]*/)
        .min(1)
        .max(128)
        .meta({
          description:
            'A unique identifier that you provide to ensure idempotency. If you retry a request that completed successfully using the same client token and the same parameters, the retry succeeds without performing any further actions. If you retry a successful request using the same client token, but one or more of the parameters are different, the retry fails.',
        }),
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
    z.object({
      attributeGroup: z
        .string()
        .regex(
          /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/attribute-groups\/[-.\w]+)/,
        )
        .min(1)
        .max(512),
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
    z.object({
      attributeGroup: z
        .string()
        .regex(
          /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/attribute-groups\/[-.\w]+)/,
        )
        .min(1)
        .max(512),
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
    z.object({
      attributeGroup: z
        .string()
        .regex(
          /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/attribute-groups\/[-.\w]+)/,
        )
        .min(1)
        .max(512),
      name: z
        .string()
        .regex(/[-.\w]+/)
        .min(1)
        .max(256)
        .meta({
          description:
            'Deprecated: The new name of the attribute group. The name must be unique in the region in which you are updating the attribute group. Please do not use this field as we have stopped supporting name updates.',
        })
        .exactOptional(),
      description: z
        .string()
        .max(1024)
        .meta({ description: 'The description of the attribute group that the user provides.' })
        .exactOptional(),
      attributes: z
        .string()
        .regex(/[\u0009\u000A\u000D\u0020-\u00FF]+/)
        .min(1)
        .max(8000)
        .meta({
          description:
            'A JSON string in the form of nested key-value pairs that represent the attributes in the group and describes an application and its components.',
        })
        .exactOptional(),
    }),
  )
  .output(UpdateAttributeGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
