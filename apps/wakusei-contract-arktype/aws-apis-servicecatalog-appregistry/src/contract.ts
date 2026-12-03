import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  AssociateAttributeGroupResponseSchema,
  AssociateResourceResponseSchema,
  CreateApplicationResponseSchema,
  CreateAttributeGroupResponseSchema,
  DeleteApplicationResponseSchema,
  DeleteAttributeGroupResponseSchema,
  DisassociateAttributeGroupResponseSchema,
  DisassociateResourceResponseSchema,
  GetApplicationResponseSchema,
  GetAssociatedResourceResponseSchema,
  GetAttributeGroupResponseSchema,
  GetConfigurationResponseSchema,
  ListApplicationsResponseSchema,
  ListAssociatedAttributeGroupsResponseSchema,
  ListAssociatedResourcesResponseSchema,
  ListAttributeGroupsForApplicationResponseSchema,
  ListAttributeGroupsResponseSchema,
  ListTagsForResourceResponseSchema,
  SyncResourceResponseSchema,
  TagKeySchema,
  TagQueryConfigurationSchema,
  TagResourceResponseSchema,
  TagValueSchema,
  UntagResourceResponseSchema,
  UpdateApplicationResponseSchema,
  UpdateAttributeGroupResponseSchema,
} from './components'

export const contract = {
  putApplicationsApplicationAttributeGroupsAttributeGroup: oc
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
    .output(AssociateAttributeGroupResponseSchema),
  deleteApplicationsApplicationAttributeGroupsAttributeGroup: oc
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
    .output(DisassociateAttributeGroupResponseSchema),
  getApplicationsApplicationResourcesResourceTypeResource: oc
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
    .output(GetAssociatedResourceResponseSchema),
  putApplicationsApplicationResourcesResourceTypeResource: oc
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
    .output(AssociateResourceResponseSchema),
  deleteApplicationsApplicationResourcesResourceTypeResource: oc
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
    .output(DisassociateResourceResponseSchema),
  getApplications: oc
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
    .output(ListApplicationsResponseSchema),
  postApplications: oc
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
    .output(CreateApplicationResponseSchema),
  getAttributeGroups: oc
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
    .output(ListAttributeGroupsResponseSchema),
  postAttributeGroups: oc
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
    .output(CreateAttributeGroupResponseSchema),
  getApplicationsApplication: oc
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
    .output(GetApplicationResponseSchema),
  deleteApplicationsApplication: oc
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
    .output(DeleteApplicationResponseSchema),
  patchApplicationsApplication: oc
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
    .output(UpdateApplicationResponseSchema),
  getAttributeGroupsAttributeGroup: oc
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
    .output(GetAttributeGroupResponseSchema),
  deleteAttributeGroupsAttributeGroup: oc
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
    .output(DeleteAttributeGroupResponseSchema),
  patchAttributeGroupsAttributeGroup: oc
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
    .output(UpdateAttributeGroupResponseSchema),
  getConfiguration: oc
    .route({
      method: 'GET',
      path: '/configuration',
      description: ' Retrieves a <code>TagKey</code> configuration from an account. ',
      successDescription: 'Success',
    })
    .output(GetConfigurationResponseSchema),
  putConfiguration: oc
    .route({
      method: 'PUT',
      path: '/configuration',
      description: ' Associates a <code>TagKey</code> configuration to an account. ',
      successDescription: 'Success',
    })
    .input(
      type({
        configuration: type({
          'tagQueryConfiguration?': type(TagQueryConfigurationSchema).and(
            type('unknown').describe(' Includes the definition of a <code>tagQuery</code>. '),
          ),
        }).describe(' Includes all of the AppRegistry settings. '),
      }),
    ),
  getApplicationsApplicationAttributeGroups: oc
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
    .output(ListAssociatedAttributeGroupsResponseSchema),
  getApplicationsApplicationResources: oc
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
    .output(ListAssociatedResourcesResponseSchema),
  getApplicationsApplicationAttributeGroupDetails: oc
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
    .output(ListAttributeGroupsForApplicationResponseSchema),
  getTagsResourceArn: oc
    .route({
      method: 'GET',
      path: '/tags/{resourceArn}',
      description: 'Lists all of the tags on the resource.',
      successDescription: 'Success',
    })
    .input(
      type({
        resourceArn: type('string')
          .and(
            /arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\-])+:([a-z]{2}(-gov)?-[a-z]+-\d{1})?:(\d{12})?:(.*)/,
          )
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters')),
      }),
    )
    .output(ListTagsForResourceResponseSchema),
  postTagsResourceArn: oc
    .route({
      method: 'POST',
      path: '/tags/{resourceArn}',
      description:
        '<p>Assigns one or more tags (key-value pairs) to the specified resource.</p> <p>Each tag consists of a key and an optional value. If a tag with the same key is already associated with the resource, this action updates its value.</p> <p>This operation returns an empty response if the call was successful.</p>',
      successDescription: 'Success',
    })
    .input(
      type({
        resourceArn: type('string')
          .and(
            /arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\-])+:([a-z]{2}(-gov)?-[a-z]+-\d{1})?:(\d{12})?:(.*)/,
          )
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters')),
        tags: type({ '[string]': TagValueSchema }).describe(
          'The new or modified tags for the resource.',
        ),
      }),
    )
    .output(TagResourceResponseSchema),
  postSyncResourceTypeResource: oc
    .route({
      method: 'POST',
      path: '/sync/{resourceType}/{resource}',
      description:
        "<p>Syncs the resource with current AppRegistry records.</p> <p>Specifically, the resource’s AppRegistry system tags sync with its associated application. We remove the resource's AppRegistry system tags if it does not associate with the application. The caller must have permissions to read and update the resource.</p>",
      successDescription: 'Success',
    })
    .input(
      type({
        resourceType: type("'CFN_STACK' | 'RESOURCE_TAG_VALUE'"),
        resource: type('string')
          .and(/\S+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      }),
    )
    .output(SyncResourceResponseSchema),
  deleteTagsResourceArnTagKeys: oc
    .route({
      method: 'DELETE',
      path: '/tags/{resourceArn}#tagKeys',
      description:
        '<p>Removes tags from a resource.</p> <p>This operation returns an empty response if the call was successful.</p>',
      successDescription: 'Success',
    })
    .input(
      type({
        resourceArn: type('string')
          .and(
            /arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\-])+:([a-z]{2}(-gov)?-[a-z]+-\d{1})?:(\d{12})?:(.*)/,
          )
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters')),
        tagKeys: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(TagKeySchema).array()).and(type('0 <= unknown[] <= 50')),
        ),
      }),
    )
    .output(UntagResourceResponseSchema),
}
