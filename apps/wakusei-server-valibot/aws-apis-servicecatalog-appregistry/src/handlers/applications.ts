import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AssociateAttributeGroupResponseSchema,
  AssociateResourceResponseSchema,
  CreateApplicationResponseSchema,
  DeleteApplicationResponseSchema,
  DisassociateAttributeGroupResponseSchema,
  DisassociateResourceResponseSchema,
  GetApplicationResponseSchema,
  GetAssociatedResourceResponseSchema,
  ListApplicationsResponseSchema,
  ListAssociatedAttributeGroupsResponseSchema,
  ListAssociatedResourcesResponseSchema,
  ListAttributeGroupsForApplicationResponseSchema,
  TagValueSchema,
  UpdateApplicationResponseSchema,
} from '../components'

export const putApplicationsApplicationAttributeGroupsAttributeGroup = os
  .route({
    method: 'PUT',
    path: '/applications/{application}/attribute-groups/{attributeGroup}',
    description:
      "Associates an attribute group with an application to augment the application's metadata with the group's attributes. This feature enables applications to be described with user-defined details that are machine-readable, such as third-party integrations.",
    successDescription: 'Success',
  })
  .input(
    v.object({
      application: v.pipe(
        v.string(),
        v.regex(
          /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/applications\/[-.\w]+)/,
        ),
        v.minCodePoints(1),
        v.maxCodePoints(256),
      ),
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
  .output(AssociateAttributeGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApplicationsApplicationAttributeGroupsAttributeGroup = os
  .route({
    method: 'DELETE',
    path: '/applications/{application}/attribute-groups/{attributeGroup}',
    description:
      "Disassociates an attribute group from an application to remove the extra attributes contained in the attribute group from the application's metadata. This operation reverts <code>AssociateAttributeGroup</code>.",
    successDescription: 'Success',
  })
  .input(
    v.object({
      application: v.pipe(
        v.string(),
        v.regex(
          /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/applications\/[-.\w]+)/,
        ),
        v.minCodePoints(1),
        v.maxCodePoints(256),
      ),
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
  .output(DisassociateAttributeGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApplicationsApplicationResourcesResourceTypeResource = os
  .route({
    method: 'GET',
    path: '/applications/{application}/resources/{resourceType}/{resource}',
    description: 'Gets the resource associated with the application.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      application: v.pipe(
        v.string(),
        v.regex(
          /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/applications\/[-.\w]+)/,
        ),
        v.minCodePoints(1),
        v.maxCodePoints(256),
      ),
      resourceType: v.picklist(['CFN_STACK', 'RESOURCE_TAG_VALUE']),
      resource: v.pipe(v.string(), v.regex(/\S+/), v.minCodePoints(1), v.maxCodePoints(256)),
    }),
  )
  .output(GetAssociatedResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApplicationsApplicationResourcesResourceTypeResource = os
  .route({
    method: 'PUT',
    path: '/applications/{application}/resources/{resourceType}/{resource}',
    description:
      ' Associates a resource with an application. The resource can be specified by its ARN or name. The application can be specified by ARN, ID, or name. ',
    successDescription: 'Success',
  })
  .input(
    v.object({
      application: v.pipe(
        v.string(),
        v.regex(
          /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/applications\/[-.\w]+)/,
        ),
        v.minCodePoints(1),
        v.maxCodePoints(256),
      ),
      resourceType: v.picklist(['CFN_STACK', 'RESOURCE_TAG_VALUE']),
      resource: v.pipe(v.string(), v.regex(/\S+/), v.minCodePoints(1), v.maxCodePoints(256)),
    }),
  )
  .output(AssociateResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApplicationsApplicationResourcesResourceTypeResource = os
  .route({
    method: 'DELETE',
    path: '/applications/{application}/resources/{resourceType}/{resource}',
    description:
      'Disassociates a resource from application. Both the resource and the application can be specified either by ID or name.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      application: v.pipe(
        v.string(),
        v.regex(
          /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/applications\/[-.\w]+)/,
        ),
        v.minCodePoints(1),
        v.maxCodePoints(256),
      ),
      resourceType: v.picklist(['CFN_STACK', 'RESOURCE_TAG_VALUE']),
      resource: v.pipe(v.string(), v.regex(/\S+/), v.minCodePoints(1), v.maxCodePoints(256)),
    }),
  )
  .output(DisassociateResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApplications = os
  .route({
    method: 'GET',
    path: '/applications',
    description: 'Retrieves a list of all of your applications. Results are paginated.',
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
  .output(ListApplicationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApplications = os
  .route({
    method: 'POST',
    path: '/applications',
    description:
      'Creates a new application that is the top-level node in a hierarchy of related cloud resource abstractions.',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    v.object({
      name: v.pipe(
        v.pipe(v.string(), v.regex(/[-.\w]+/), v.minCodePoints(1), v.maxCodePoints(256)),
        v.description(
          'The name of the application. The name must be unique in the region in which you are creating the application.',
        ),
      ),
      description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(1024)),
          v.description('The description of the application.'),
        ),
      ),
      tags: v.optional(
        v.pipe(
          v.record(v.string(), TagValueSchema),
          v.description('Key-value pairs you can use to associate with the application.'),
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
  .output(CreateApplicationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApplicationsApplication = os
  .route({
    method: 'GET',
    path: '/applications/{application}',
    description:
      ' Retrieves metadata information about one of your applications. The application can be specified by its ARN, ID, or name (which is unique within one account in one region at a given point in time). Specify by ARN or ID in automated workflows if you want to make sure that the exact same application is returned or a <code>ResourceNotFoundException</code> is thrown, avoiding the ABA addressing problem. ',
    successDescription: 'Success',
  })
  .input(
    v.object({
      application: v.pipe(
        v.string(),
        v.regex(
          /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/applications\/[-.\w]+)/,
        ),
        v.minCodePoints(1),
        v.maxCodePoints(256),
      ),
    }),
  )
  .output(GetApplicationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApplicationsApplication = os
  .route({
    method: 'DELETE',
    path: '/applications/{application}',
    description:
      'Deletes an application that is specified either by its application ID, name, or ARN. All associated attribute groups and resources must be disassociated from it before deleting an application.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      application: v.pipe(
        v.string(),
        v.regex(
          /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/applications\/[-.\w]+)/,
        ),
        v.minCodePoints(1),
        v.maxCodePoints(256),
      ),
    }),
  )
  .output(DeleteApplicationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApplicationsApplication = os
  .route({
    method: 'PATCH',
    path: '/applications/{application}',
    description: 'Updates an existing application with new attributes.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      application: v.pipe(
        v.string(),
        v.regex(
          /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/applications\/[-.\w]+)/,
        ),
        v.minCodePoints(1),
        v.maxCodePoints(256),
      ),
      name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/[-.\w]+/), v.minCodePoints(1), v.maxCodePoints(256)),
          v.description(
            'Deprecated: The new name of the application. The name must be unique in the region in which you are updating the application. Please do not use this field as we have stopped supporting name updates.',
          ),
        ),
      ),
      description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(1024)),
          v.description('The new description of the application.'),
        ),
      ),
    }),
  )
  .output(UpdateApplicationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApplicationsApplicationAttributeGroups = os
  .route({
    method: 'GET',
    path: '/applications/{application}/attribute-groups',
    description:
      'Lists all attribute groups that are associated with specified application. Results are paginated.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      application: v.pipe(
        v.string(),
        v.regex(
          /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/applications\/[-.\w]+)/,
        ),
        v.minCodePoints(1),
        v.maxCodePoints(256),
      ),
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
  .output(ListAssociatedAttributeGroupsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApplicationsApplicationResources = os
  .route({
    method: 'GET',
    path: '/applications/{application}/resources',
    description:
      '<p> Lists all of the resources that are associated with the specified application. Results are paginated. </p> <note> <p> If you share an application, and a consumer account associates a tag query to the application, all of the users who can access the application can also view the tag values in all accounts that are associated with it using this API. </p> </note>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      application: v.pipe(
        v.string(),
        v.regex(
          /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/applications\/[-.\w]+)/,
        ),
        v.minCodePoints(1),
        v.maxCodePoints(256),
      ),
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
  .output(ListAssociatedResourcesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApplicationsApplicationAttributeGroupDetails = os
  .route({
    method: 'GET',
    path: '/applications/{application}/attribute-group-details',
    description:
      'Lists the details of all attribute groups associated with a specific application. The results display in pages.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      application: v.pipe(
        v.string(),
        v.regex(
          /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/applications\/[-.\w]+)/,
        ),
        v.minCodePoints(1),
        v.maxCodePoints(256),
      ),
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
  .output(ListAttributeGroupsForApplicationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
