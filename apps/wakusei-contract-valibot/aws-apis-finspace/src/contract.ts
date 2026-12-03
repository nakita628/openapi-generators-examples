import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.object({
        nextToken: v.optional(
          v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(1), v.maxCodePoints(1000)),
        ),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(100),
          ),
        ),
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
      v.object({
        name: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9]+[a-zA-Z0-9-]*[a-zA-Z0-9]$/),
            v.minCodePoints(1),
            v.maxCodePoints(255),
          ),
          v.description('The name of the FinSpace environment to be created.'),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[a-zA-Z0-9. ]{1,1000}$/),
              v.minCodePoints(1),
              v.maxCodePoints(1000),
            ),
            v.description('The description of the FinSpace environment to be created.'),
          ),
        ),
        kmsKeyId: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[a-zA-Z-0-9-:\/]*$/),
              v.minCodePoints(1),
              v.maxCodePoints(1000),
            ),
            v.description('The KMS key id to encrypt your data in the FinSpace environment.'),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description('Add tags to your FinSpace environment.'),
          ),
        ),
        federationMode: v.optional(
          v.pipe(
            v.picklist(['FEDERATED', 'LOCAL']),
            v.description(
              '<p>Authentication mode for the environment.</p> <ul> <li> <p> <code>FEDERATED</code> - Users access FinSpace through Single Sign On (SSO) via your Identity provider.</p> </li> <li> <p> <code>LOCAL</code> - Users access FinSpace via email and password managed within the FinSpace environment.</p> </li> </ul>',
            ),
          ),
        ),
        federationParameters: v.optional(
          v.pipe(
            v.partial(
              v.object({
                samlMetadataDocument: v.intersect([
                  SamlMetadataDocumentSchema,
                  v.pipe(
                    v.any(),
                    v.description('SAML 2.0 Metadata document from identity provider (IdP).'),
                  ),
                ]),
                samlMetadataURL: v.intersect([
                  UrlSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Provide the metadata URL from your SAML 2.0 compliant identity provider (IdP).',
                    ),
                  ),
                ]),
                applicationCallBackURL: v.intersect([
                  UrlSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The redirect or sign-in URL that should be entered into the SAML 2.0 compliant identity provider configuration (IdP).',
                    ),
                  ),
                ]),
                federationURN: v.intersect([
                  UrnSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The Uniform Resource Name (URN). Also referred as Service Provider URN or Audience URI or Service Provider Entity ID.',
                    ),
                  ),
                ]),
                federationProviderName: v.intersect([
                  FederationProviderNameSchema,
                  v.pipe(v.any(), v.description('Name of the identity provider (IdP).')),
                ]),
                attributeMap: v.intersect([
                  AttributeMapSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'SAML attribute name and value. The name must always be <code>Email</code> and the value should be set to the attribute definition in which user email is set. For example, name would be <code>Email</code> and value <code>http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress</code>. Please check your SAML 2.0 compliant identity provider (IdP) documentation for details.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Configuration information when authentication mode is FEDERATED.'),
          ),
        ),
        superuserParameters: v.optional(
          v.pipe(
            v.partial(
              v.object({
                emailAddress: v.intersect([
                  EmailIdSchema,
                  v.pipe(v.any(), v.description('The email address of the superuser.')),
                ]),
                firstName: v.intersect([
                  NameStringSchema,
                  v.pipe(v.any(), v.description('The first name of the superuser.')),
                ]),
                lastName: v.intersect([
                  NameStringSchema,
                  v.pipe(v.any(), v.description('The last name of the superuser.')),
                ]),
              }),
            ),
            v.description('Configuration information for the superuser.'),
          ),
        ),
        dataBundles: v.optional(
          v.pipe(
            v.array(DataBundleArnSchema),
            v.description(
              '<p>The list of Amazon Resource Names (ARN) of the data bundles to install. Currently supported data bundle ARNs:</p> <ul> <li> <p> <code>arn:aws:finspace:${Region}::data-bundle/capital-markets-sample</code> - Contains sample Capital Markets datasets, categories and controlled vocabularies.</p> </li> <li> <p> <code>arn:aws:finspace:${Region}::data-bundle/taq</code> (default) - Contains trades and quotes data in addition to sample Capital Markets data.</p> </li> </ul>',
            ),
          ),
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
      v.object({
        environmentId: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9]{1,26}$/),
          v.minCodePoints(1),
          v.maxCodePoints(26),
        ),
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
      v.object({
        environmentId: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9]{1,26}$/),
          v.minCodePoints(1),
          v.maxCodePoints(26),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[a-zA-Z0-9]+[a-zA-Z0-9-]*[a-zA-Z0-9]$/),
              v.minCodePoints(1),
              v.maxCodePoints(255),
            ),
            v.description('The name of the environment.'),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[a-zA-Z0-9. ]{1,1000}$/),
              v.minCodePoints(1),
              v.maxCodePoints(1000),
            ),
            v.description('The description of the environment.'),
          ),
        ),
        federationMode: v.optional(
          v.pipe(
            v.picklist(['FEDERATED', 'LOCAL']),
            v.description(
              '<p>Authentication mode for the environment.</p> <ul> <li> <p> <code>FEDERATED</code> - Users access FinSpace through Single Sign On (SSO) via your Identity provider.</p> </li> <li> <p> <code>LOCAL</code> - Users access FinSpace via email and password managed within the FinSpace environment.</p> </li> </ul>',
            ),
          ),
        ),
        federationParameters: v.optional(
          v.pipe(
            v.partial(
              v.object({
                samlMetadataDocument: v.intersect([
                  SamlMetadataDocumentSchema,
                  v.pipe(
                    v.any(),
                    v.description('SAML 2.0 Metadata document from identity provider (IdP).'),
                  ),
                ]),
                samlMetadataURL: v.intersect([
                  UrlSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Provide the metadata URL from your SAML 2.0 compliant identity provider (IdP).',
                    ),
                  ),
                ]),
                applicationCallBackURL: v.intersect([
                  UrlSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The redirect or sign-in URL that should be entered into the SAML 2.0 compliant identity provider configuration (IdP).',
                    ),
                  ),
                ]),
                federationURN: v.intersect([
                  UrnSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The Uniform Resource Name (URN). Also referred as Service Provider URN or Audience URI or Service Provider Entity ID.',
                    ),
                  ),
                ]),
                federationProviderName: v.intersect([
                  FederationProviderNameSchema,
                  v.pipe(v.any(), v.description('Name of the identity provider (IdP).')),
                ]),
                attributeMap: v.intersect([
                  AttributeMapSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'SAML attribute name and value. The name must always be <code>Email</code> and the value should be set to the attribute definition in which user email is set. For example, name would be <code>Email</code> and value <code>http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress</code>. Please check your SAML 2.0 compliant identity provider (IdP) documentation for details.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Configuration information when authentication mode is FEDERATED.'),
          ),
        ),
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
      v.object({
        environmentId: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9]{1,26}$/),
          v.minCodePoints(1),
          v.maxCodePoints(26),
        ),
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
      v.object({
        resourceArn: v.pipe(
          v.string(),
          v.regex(
            /^arn:aws:finspace:[A-Za-z0-9_\/.-]{0,63}:\d+:environment\/[0-9A-Za-z_-]{1,128}$/,
          ),
          v.minCodePoints(20),
          v.maxCodePoints(2048),
        ),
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
      v.object({
        resourceArn: v.pipe(
          v.string(),
          v.regex(
            /^arn:aws:finspace:[A-Za-z0-9_\/.-]{0,63}:\d+:environment\/[0-9A-Za-z_-]{1,128}$/,
          ),
          v.minCodePoints(20),
          v.maxCodePoints(2048),
        ),
        tags: v.pipe(
          v.record(v.string(), TagValueSchema),
          v.description('One or more tags to be assigned to the resource.'),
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
      v.object({
        resourceArn: v.pipe(
          v.string(),
          v.regex(
            /^arn:aws:finspace:[A-Za-z0-9_\/.-]{0,63}:\d+:environment\/[0-9A-Za-z_-]{1,128}$/,
          ),
          v.minCodePoints(20),
          v.maxCodePoints(2048),
        ),
        tagKeys: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(TagKeySchema),
          v.minLength(1),
          v.maxLength(50),
        ),
      }),
    )
    .output(UntagResourceResponseSchema),
}
