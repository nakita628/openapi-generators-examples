import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  AttributeMapSchema,
  CreateEnvironmentResponseSchema,
  DataBundleArnSchema,
  DeleteEnvironmentResponseSchema,
  EmailIdSchema,
  FederationProviderNameSchema,
  GetEnvironmentResponseSchema,
  ListEnvironmentsResponseSchema,
  ListTagsForResourceResponseSchema,
  NameStringSchema,
  SamlMetadataDocumentSchema,
  TagKeySchema,
  TagResourceResponseSchema,
  TagValueSchema,
  UntagResourceResponseSchema,
  UpdateEnvironmentResponseSchema,
  UrlSchema,
  UrnSchema,
} from './components'

export const contract = {
  getEnvironment: oc
    .route({
      method: 'GET',
      path: '/environment',
      description: 'A list of all of your FinSpace environments.',
      successDescription: 'Success',
    })
    .input(
      type({
        'nextToken?': type('string')
          .and(/.*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 100'),
      }),
    )
    .output(ListEnvironmentsResponseSchema),
  postEnvironment: oc
    .route({
      method: 'POST',
      path: '/environment',
      description: 'Create a new FinSpace environment.',
      successDescription: 'Success',
    })
    .input(
      type({
        name: type('string')
          .and(/^[a-zA-Z0-9]+[a-zA-Z0-9-]*[a-zA-Z0-9]$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The name of the FinSpace environment to be created.'),
        'description?': type('string')
          .and(/^[a-zA-Z0-9. ]{1,1000}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe('The description of the FinSpace environment to be created.'),
        'kmsKeyId?': type('string')
          .and(/^[a-zA-Z-0-9-:\/]*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe('The KMS key id to encrypt your data in the FinSpace environment.'),
        'tags?': type({ '[string]': TagValueSchema }).describe(
          'Add tags to your FinSpace environment.',
        ),
        'federationMode?': type("'FEDERATED' | 'LOCAL'").describe(
          '<p>Authentication mode for the environment.</p> <ul> <li> <p> <code>FEDERATED</code> - Users access FinSpace through Single Sign On (SSO) via your Identity provider.</p> </li> <li> <p> <code>LOCAL</code> - Users access FinSpace via email and password managed within the FinSpace environment.</p> </li> </ul>',
        ),
        'federationParameters?': type({
          'samlMetadataDocument?': type(SamlMetadataDocumentSchema).and(
            type('unknown').describe('SAML 2.0 Metadata document from identity provider (IdP).'),
          ),
          'samlMetadataURL?': type(UrlSchema).and(
            type('unknown').describe(
              'Provide the metadata URL from your SAML 2.0 compliant identity provider (IdP).',
            ),
          ),
          'applicationCallBackURL?': type(UrlSchema).and(
            type('unknown').describe(
              'The redirect or sign-in URL that should be entered into the SAML 2.0 compliant identity provider configuration (IdP).',
            ),
          ),
          'federationURN?': type(UrnSchema).and(
            type('unknown').describe(
              'The Uniform Resource Name (URN). Also referred as Service Provider URN or Audience URI or Service Provider Entity ID.',
            ),
          ),
          'federationProviderName?': type(FederationProviderNameSchema).and(
            type('unknown').describe('Name of the identity provider (IdP).'),
          ),
          'attributeMap?': type(AttributeMapSchema).and(
            type('unknown').describe(
              'SAML attribute name and value. The name must always be <code>Email</code> and the value should be set to the attribute definition in which user email is set. For example, name would be <code>Email</code> and value <code>http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress</code>. Please check your SAML 2.0 compliant identity provider (IdP) documentation for details.',
            ),
          ),
        }).describe('Configuration information when authentication mode is FEDERATED.'),
        'superuserParameters?': type({
          'emailAddress?': type(EmailIdSchema).and(
            type('unknown').describe('The email address of the superuser.'),
          ),
          'firstName?': type(NameStringSchema).and(
            type('unknown').describe('The first name of the superuser.'),
          ),
          'lastName?': type(NameStringSchema).and(
            type('unknown').describe('The last name of the superuser.'),
          ),
        }).describe('Configuration information for the superuser.'),
        'dataBundles?': type(DataBundleArnSchema)
          .array()
          .describe(
            '<p>The list of Amazon Resource Names (ARN) of the data bundles to install. Currently supported data bundle ARNs:</p> <ul> <li> <p> <code>arn:aws:finspace:${Region}::data-bundle/capital-markets-sample</code> - Contains sample Capital Markets datasets, categories and controlled vocabularies.</p> </li> <li> <p> <code>arn:aws:finspace:${Region}::data-bundle/taq</code> (default) - Contains trades and quotes data in addition to sample Capital Markets data.</p> </li> </ul>',
          ),
      }),
    )
    .output(CreateEnvironmentResponseSchema),
  getEnvironmentEnvironmentId: oc
    .route({
      method: 'GET',
      path: '/environment/{environmentId}',
      description: 'Returns the FinSpace environment object.',
      successDescription: 'Success',
    })
    .input(
      type({
        environmentId: type('string')
          .and(/^[a-zA-Z0-9]{1,26}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 26 || ctx.mustBe('at most 26 characters')),
      }),
    )
    .output(GetEnvironmentResponseSchema),
  putEnvironmentEnvironmentId: oc
    .route({
      method: 'PUT',
      path: '/environment/{environmentId}',
      description: 'Update your FinSpace environment.',
      successDescription: 'Success',
    })
    .input(
      type({
        environmentId: type('string')
          .and(/^[a-zA-Z0-9]{1,26}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 26 || ctx.mustBe('at most 26 characters')),
        'name?': type('string')
          .and(/^[a-zA-Z0-9]+[a-zA-Z0-9-]*[a-zA-Z0-9]$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The name of the environment.'),
        'description?': type('string')
          .and(/^[a-zA-Z0-9. ]{1,1000}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe('The description of the environment.'),
        'federationMode?': type("'FEDERATED' | 'LOCAL'").describe(
          '<p>Authentication mode for the environment.</p> <ul> <li> <p> <code>FEDERATED</code> - Users access FinSpace through Single Sign On (SSO) via your Identity provider.</p> </li> <li> <p> <code>LOCAL</code> - Users access FinSpace via email and password managed within the FinSpace environment.</p> </li> </ul>',
        ),
        'federationParameters?': type({
          'samlMetadataDocument?': type(SamlMetadataDocumentSchema).and(
            type('unknown').describe('SAML 2.0 Metadata document from identity provider (IdP).'),
          ),
          'samlMetadataURL?': type(UrlSchema).and(
            type('unknown').describe(
              'Provide the metadata URL from your SAML 2.0 compliant identity provider (IdP).',
            ),
          ),
          'applicationCallBackURL?': type(UrlSchema).and(
            type('unknown').describe(
              'The redirect or sign-in URL that should be entered into the SAML 2.0 compliant identity provider configuration (IdP).',
            ),
          ),
          'federationURN?': type(UrnSchema).and(
            type('unknown').describe(
              'The Uniform Resource Name (URN). Also referred as Service Provider URN or Audience URI or Service Provider Entity ID.',
            ),
          ),
          'federationProviderName?': type(FederationProviderNameSchema).and(
            type('unknown').describe('Name of the identity provider (IdP).'),
          ),
          'attributeMap?': type(AttributeMapSchema).and(
            type('unknown').describe(
              'SAML attribute name and value. The name must always be <code>Email</code> and the value should be set to the attribute definition in which user email is set. For example, name would be <code>Email</code> and value <code>http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress</code>. Please check your SAML 2.0 compliant identity provider (IdP) documentation for details.',
            ),
          ),
        }).describe('Configuration information when authentication mode is FEDERATED.'),
      }),
    )
    .output(UpdateEnvironmentResponseSchema),
  deleteEnvironmentEnvironmentId: oc
    .route({
      method: 'DELETE',
      path: '/environment/{environmentId}',
      description: 'Delete an FinSpace environment.',
      successDescription: 'Success',
    })
    .input(
      type({
        environmentId: type('string')
          .and(/^[a-zA-Z0-9]{1,26}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 26 || ctx.mustBe('at most 26 characters')),
      }),
    )
    .output(DeleteEnvironmentResponseSchema),
  getTagsResourceArn: oc
    .route({
      method: 'GET',
      path: '/tags/{resourceArn}',
      description: 'A list of all tags for a resource.',
      successDescription: 'Success',
    })
    .input(
      type({
        resourceArn: type('string')
          .and(/^arn:aws:finspace:[A-Za-z0-9_\/.-]{0,63}:\d+:environment\/[0-9A-Za-z_-]{1,128}$/)
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
      }),
    )
    .output(ListTagsForResourceResponseSchema),
  postTagsResourceArn: oc
    .route({
      method: 'POST',
      path: '/tags/{resourceArn}',
      description: 'Adds metadata tags to a FinSpace resource.',
      successDescription: 'Success',
    })
    .input(
      type({
        resourceArn: type('string')
          .and(/^arn:aws:finspace:[A-Za-z0-9_\/.-]{0,63}:\d+:environment\/[0-9A-Za-z_-]{1,128}$/)
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        tags: type({ '[string]': TagValueSchema }).describe(
          'One or more tags to be assigned to the resource.',
        ),
      }),
    )
    .output(TagResourceResponseSchema),
  deleteTagsResourceArnTagKeys: oc
    .route({
      method: 'DELETE',
      path: '/tags/{resourceArn}#tagKeys',
      description: 'Removes metadata tags from a FinSpace resource.',
      successDescription: 'Success',
    })
    .input(
      type({
        resourceArn: type('string')
          .and(/^arn:aws:finspace:[A-Za-z0-9_\/.-]{0,63}:\d+:environment\/[0-9A-Za-z_-]{1,128}$/)
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        tagKeys: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(TagKeySchema).array()).and(type('1 <= unknown[] <= 50')),
        ),
      }),
    )
    .output(UntagResourceResponseSchema),
}
