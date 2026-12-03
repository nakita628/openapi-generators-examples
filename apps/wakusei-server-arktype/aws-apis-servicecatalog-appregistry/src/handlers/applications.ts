import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      application: type('string')
        .and(
          /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/applications\/[-.\w]+)/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      attributeGroup: type('string')
        .and(
          /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/attribute-groups\/[-.\w]+)/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters')),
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
    type({
      application: type('string')
        .and(
          /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/applications\/[-.\w]+)/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      attributeGroup: type('string')
        .and(
          /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/attribute-groups\/[-.\w]+)/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters')),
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
    type({
      application: type('string')
        .and(
          /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/applications\/[-.\w]+)/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      resourceType: type("'CFN_STACK' | 'RESOURCE_TAG_VALUE'"),
      resource: type('string')
        .and(/\S+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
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
    type({
      application: type('string')
        .and(
          /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/applications\/[-.\w]+)/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      resourceType: type("'CFN_STACK' | 'RESOURCE_TAG_VALUE'"),
      resource: type('string')
        .and(/\S+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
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
    type({
      application: type('string')
        .and(
          /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/applications\/[-.\w]+)/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      resourceType: type("'CFN_STACK' | 'RESOURCE_TAG_VALUE'"),
      resource: type('string')
        .and(/\S+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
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
    type({
      name: type('string')
        .and(/[-.\w]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe(
          'The name of the application. The name must be unique in the region in which you are creating the application.',
        ),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe('The description of the application.'),
      'tags?': type({ '[string]': TagValueSchema }).describe(
        'Key-value pairs you can use to associate with the application.',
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
    type({
      application: type('string')
        .and(
          /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/applications\/[-.\w]+)/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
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
    type({
      application: type('string')
        .and(
          /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/applications\/[-.\w]+)/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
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
    type({
      application: type('string')
        .and(
          /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/applications\/[-.\w]+)/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      'name?': type('string')
        .and(/[-.\w]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe(
          'Deprecated: The new name of the application. The name must be unique in the region in which you are updating the application. Please do not use this field as we have stopped supporting name updates.',
        ),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe('The new description of the application.'),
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
    type({
      application: type('string')
        .and(
          /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/applications\/[-.\w]+)/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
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
    type({
      application: type('string')
        .and(
          /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/applications\/[-.\w]+)/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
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
    type({
      application: type('string')
        .and(
          /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/applications\/[-.\w]+)/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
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
  .output(ListAttributeGroupsForApplicationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
